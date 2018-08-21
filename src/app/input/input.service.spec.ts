import { TestBed, inject } from '@angular/core/testing';

import {Creature} from '../map-object/creature/creature';
import {InputService} from './input.service';
import {EventQueueService} from '../events/event-queue/event-queue.service';
import {Location} from '../map/location';
import {MovementAction} from '../events/events/movement-action.enum';
import {Vector} from '../../import/vector/vector';
import {MovementEvent} from '../events/events/movement-event';
import {MousePositionUpdateEvent} from '../events/events/mouse-position-update-event';

describe('InputService', () => {
    let player;
    let service;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [InputService]
        });

        player = new Creature(new Location(10, 10), new Vector(0, 1), 15, 2, 1);
    });

    beforeEach(inject([InputService], (ss) => {
        service = ss;
    }));

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should correctly handle key down events', () => {
        const eventSpy = spyOn(TestBed.get(EventQueueService), 'addEvent');

        const keyEventUp = new KeyboardEvent('testevent', {
            code: 'KeyW'
        });

        const keyEventDown = new KeyboardEvent('testevent', {
            code: 'KeyS'
        });

        const keyEventLeft = new KeyboardEvent('testevent', {
            code: 'KeyA'
        });

        const keyEventRight = new KeyboardEvent('testevent', {
            code: 'KeyD'
        });

        const keyEventNone = new KeyboardEvent('testevent', {
            code: 'KeyX'
        });

        service.handleKeyDownEvent(keyEventUp);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.START_MOVE_UP));
        service.handleKeyDownEvent(keyEventDown);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.START_MOVE_DOWN));
        service.handleKeyDownEvent(keyEventLeft);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.START_MOVE_LEFT));
        service.handleKeyDownEvent(keyEventRight);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.START_MOVE_RIGHT));
        service.handleKeyDownEvent(keyEventNone);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.NONE));

        expect(eventSpy).toHaveBeenCalledTimes(5);
    });

    it('should correctly handle key up events', () => {
        const eventSpy = spyOn(TestBed.get(EventQueueService), 'addEvent');

        const keyEventUp = new KeyboardEvent('testevent', {
            code: 'KeyW'
        });

        const keyEventDown = new KeyboardEvent('testevent', {
            code: 'KeyS'
        });

        const keyEventLeft = new KeyboardEvent('testevent', {
            code: 'KeyA'
        });

        const keyEventRight = new KeyboardEvent('testevent', {
            code: 'KeyD'
        });

        const keyEventNone = new KeyboardEvent('testevent', {
            code: 'KeyX'
        });

        service.handleKeyUpEvent(keyEventUp);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.END_MOVE_UP));
        service.handleKeyUpEvent(keyEventDown);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.END_MOVE_DOWN));
        service.handleKeyUpEvent(keyEventLeft);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.END_MOVE_LEFT));
        service.handleKeyUpEvent(keyEventRight);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.END_MOVE_RIGHT));
        service.handleKeyUpEvent(keyEventNone);
        expect(eventSpy).toHaveBeenCalledWith(new MovementEvent(player, MovementAction.NONE));

        expect(eventSpy).toHaveBeenCalledTimes(5);
    });

    it('should correctly handle mouse move events', () => {
        const eventSpy = spyOn(TestBed.get(EventQueueService), 'addEvent');
        const mouseEvent = new MouseEvent('testEvent', {
            clientX: 10,
            clientY: 10
        });

        service.handleMouseMoveEvent(mouseEvent);

        expect(eventSpy).toHaveBeenCalledTimes(1);
        expect(eventSpy).toHaveBeenCalledWith(new MousePositionUpdateEvent(player, new Location(1, 1)));
    });
});
