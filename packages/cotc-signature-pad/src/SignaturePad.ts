/**
 * SignaturePad - A signature pad component for canvas-based signature capture
 * Supports both touch and mouse operations
 */

export interface SignaturePadOptions {
    width?: number;
    height?: number;
    backgroundColor?: string;
    panColor?: string;
}

class SignaturePad {
    private element: HTMLCanvasElement;
    private ctx: CanvasRenderingContext2D;
    private signing: boolean = false;
    private cWidth: number;
    private cHeight: number;
    private backgroundColor: string;
    private panColor: string;
    private base64Data: string = '';
    private history: ImageData[] = [];
    private redoStack: ImageData[] = [];

    constructor(id: string, options: SignaturePadOptions = {}) {
        const element = document.getElementById(id);
        if (!element || !(element instanceof HTMLCanvasElement)) {
            throw new Error(`Element with id "${id}" is not a canvas element`);
        }

        this.element = element;
        this.cWidth = options.width || 300;
        this.cHeight = options.height || 150;
        this.backgroundColor = options.backgroundColor || 'transparent';
        this.panColor = options.panColor || '#000000';

        const ctx = this.element.getContext('2d');
        if (!ctx) {
            throw new Error('Could not get canvas 2D context');
        }
        this.ctx = ctx;

        this.init();
    }

    private init(): void {
        this.ctx.canvas.width = this.cWidth;
        this.ctx.canvas.height = this.cHeight;
        this.clearRect();

        // Set background color
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.cWidth, this.cHeight);

        // Add event listeners
        this.element.addEventListener('touchstart', this.handleTouchStart.bind(this));
        this.element.addEventListener('touchmove', this.handleTouchMove.bind(this));
        this.element.addEventListener('touchend', this.handleTouchEnd.bind(this));
        this.element.addEventListener('mousedown', this.handleTouchStart.bind(this));
        this.element.addEventListener('mousemove', this.handleTouchMove.bind(this));
        this.element.addEventListener('mouseup', this.handleTouchEnd.bind(this));
    }

    private clearRect(): void {
        this.ctx.clearRect(0, 0, this.cWidth, this.cHeight);
        this.base64Data = '';
    }

    private initPan(): void {
        this.ctx.lineWidth = 1;
        this.ctx.lineCap = 'round';
        this.ctx.lineJoin = 'round';
        this.ctx.fillStyle = this.panColor;
        this.ctx.strokeStyle = this.panColor;
        this.ctx.shadowBlur = 1;
        this.ctx.shadowColor = '#000000';
    }

    private getTouchXY(e: TouchEvent | MouseEvent): { x: number; y: number } {
        // 使用 getBoundingClientRect 获取画布的精确位置
        const rect = this.element.getBoundingClientRect();
        let clientX = 0;
        let clientY = 0;

        if (e.type.indexOf('touch') > -1) {
            const touchEvent = e as TouchEvent;
            clientX = touchEvent.touches[0].clientX;
            clientY = touchEvent.touches[0].clientY;
        } else {
            const mouseEvent = e as MouseEvent;
            clientX = mouseEvent.clientX;
            clientY = mouseEvent.clientY;
        }

        // 计算相对于画布的坐标
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        return { x, y };
    }

    private handleTouchStart(e: TouchEvent | MouseEvent): void {
        if (e.type === 'touchstart' && (e as TouchEvent).touches.length >= 2) {
            return; // Ignore multi-touch
        }

        this.initPan();
        this.signing = true;
        const { x, y } = this.getTouchXY(e);
        this.ctx.beginPath();
        this.ctx.moveTo(x, y);
        e.preventDefault();
    }

    private handleTouchMove(e: TouchEvent | MouseEvent): void {
        if (!this.signing) {
            return;
        }

        const { x, y } = this.getTouchXY(e);
        this.ctx.lineTo(x, y);
        this.ctx.stroke();
        e.preventDefault();
    }

    private handleTouchEnd(e: TouchEvent | MouseEvent): void {
        this.signing = false;
        this.saveHistory();
        e.preventDefault();
    }

    /**
     * Get the signature as a Base64-encoded PNG image
     */
    public getImage(): string {
        this.base64Data = this.element.toDataURL('image/png');
        return this.base64Data;
    }

    /**
     * Clear the signature pad
     */
    public clear(): void {
        this.clearRect();
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.cWidth, this.cHeight);
        this.saveHistory();
    }

    private saveHistory(): void {
        const imageData = this.ctx.getImageData(0, 0, this.cWidth, this.cHeight);
        this.history.push(imageData);
        this.redoStack = [];
    }

    /**
     * Undo the last stroke
     */
    public undo(): void {
        if (this.history.length > 1) {
            const popped = this.history.pop();
            if (popped) {
                this.redoStack.push(popped);
            }
            const imageData = this.history[this.history.length - 1];
            this.clearRect();
            this.ctx.putImageData(imageData, 0, 0);
        }
    }

    /**
     * Redo the last undone stroke
     */
    public redo(): void {
        if (this.redoStack.length > 0) {
            const imageData = this.redoStack.pop();
            if (imageData) {
                this.history.push(imageData);
                this.clearRect();
                this.ctx.putImageData(imageData, 0, 0);
            }
        }
    }

    /**
     * Destroy the signature pad and remove event listeners
     */
    public destroy(): void {
        this.element.removeEventListener('touchstart', this.handleTouchStart.bind(this));
        this.element.removeEventListener('touchmove', this.handleTouchMove.bind(this));
        this.element.removeEventListener('touchend', this.handleTouchEnd.bind(this));
        this.element.removeEventListener('mousedown', this.handleTouchStart.bind(this));
        this.element.removeEventListener('mousemove', this.handleTouchMove.bind(this));
        this.element.removeEventListener('mouseup', this.handleTouchEnd.bind(this));
    }
}

export default SignaturePad;
