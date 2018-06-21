import {AfterViewInit, Component, ElementRef, HostListener, ViewChild} from '@angular/core';
import {InputService} from './input/input.service';
import {CanvasDrawerService} from './canvasDrawer/canvas-drawer.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit {
    title = 'hack/slash';

    @ViewChild('displayCanvas') displayCanvas: ElementRef;

    constructor(
        private canvasDrawer: CanvasDrawerService,
        private inputService: InputService
    ) {}

    // @HostListener('window:keyup', ['$event'])
    // keyUp(event: KeyboardEvent) {
    //     this.inputService.handleKeyUpEvent(event);
    // }

    @HostListener('window:keydown', ['$event'])
    keyDown(event: KeyboardEvent) {
        this.inputService.handleKeyDownEvent(event);
    }

    ngAfterViewInit() {
        this.canvasDrawer.setCanvas(this.displayCanvas.nativeElement);
        this.canvasDrawer.startDraw();
    }
}
