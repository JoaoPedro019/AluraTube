import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class WebRTCService {
  async getMockStream(): Promise<MediaStream> {
    const canvas = document.createElement('canvas');
    canvas.width = 640;
    canvas.height = 480;
    const ctx = canvas.getContext('2d')!;

    // Simulate a moving rectangle to show life in the stream
    let x = 0;
    const draw = () => {
      ctx.fillStyle = 'black';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'lime';
      ctx.fillRect(x, 100, 50, 50);
      x = (x + 2) % canvas.width;
      requestAnimationFrame(draw);
    };
    draw();

    return (canvas as any).captureStream(30);
  }
}
