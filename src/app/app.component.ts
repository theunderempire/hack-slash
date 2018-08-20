import {AfterViewInit, Component, ElementRef, HostListener, ViewChild} from '@angular/core';
import {InputService} from './input/input.service';
import {CanvasDrawerService} from './canvasDrawer/canvas-drawer.service';
import {EventQueueService} from './event-queue.service';
import {CreatureService} from './creature.service';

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
        private creatureService: CreatureService,
        private eventQueue: EventQueueService,
        private inputService: InputService
    ) {}

    @HostListener('window:keyup', ['$event'])
    keyUp(event: KeyboardEvent) {
        this.inputService.handleKeyUpEvent(event);
    }

    @HostListener('window:keydown', ['$event'])
    keyDown(event: KeyboardEvent) {
        this.inputService.handleKeyDownEvent(event);
    }

    @HostListener('window:mousemove', ['$event'])
    mouseMove(event: MouseEvent) {
        this.inputService.handleMouseMoveEvent(event);
    }

    ngAfterViewInit() {
        this.canvasDrawer.setCanvas(this.displayCanvas.nativeElement);
        this.eventQueue.init();
    }
}
