import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class MapService {
    canvas: HTMLCanvasElement;

    constructor() {}

    setCanvas(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
    }
}
