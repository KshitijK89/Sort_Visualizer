class Square {
    constructor(x, y, size, color, value) {
        this.loc = { x, y };
        this.size = size;
        this.color = color;
        this.value = value;
        this.queue = [];
    }

    moveTo(newLoc, frameCount = 40) {
        for (let i = 1; i <= frameCount; i++) {
            const t = i / frameCount;
            this.queue.push(vLerp(this.loc, newLoc, t));
        }
    }

    draw(ctx) {
        let changed = false;
        if (this.queue.length > 0) {
            this.loc = this.queue.shift();
            changed = true;
        }
        const { x, y } = this.loc;

        ctx.fillStyle = this.color;
        ctx.strokeStyle = "black";
        ctx.lineWidth = 2; // Thicker border

        ctx.beginPath();
        ctx.rect(x - this.size / 2, y - this.size / 2, this.size, this.size);
        ctx.fill();
        ctx.stroke();

        // Draw the value inside the square
        ctx.fillStyle = "black";
        ctx.font = `bold ${this.size / 2}px Arial`; // Bold font
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.value.toString(), x, y);

        return changed;
    }
}