import {AfterViewInit, Component, ElementRef, HostListener, ViewChild} from '@angular/core';
import {InputService} from './input/input.service';
import {CanvasDrawerService} from './map/canvasDrawer/canvas-drawer.service';
import {EventQueueService} from './events/event-queue/event-queue.service';
import {CreatureService} from './map-object/handlers/creature.service';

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

    @HostListener('window:click', ['$event'])
    mouseClick(event: MouseEvent) {
        this.inputService.handleMouseClickEvent(event);
    }

    ngAfterViewInit() {
        this.canvasDrawer.setCanvas(this.displayCanvas.nativeElement);
        this.eventQueue.init();
    }
}
