import {Creature} from './creature';
import {Location} from '../map/location';
import {noop} from 'rxjs';
import {Vector} from '../../import/vector/vector';

let creature;

describe('Creature', () => {
    beforeEach(function () {
        creature = new Creature(
            new Location(10, 10),
            new Vector(0, 1),
            10,
            2,
            1
        );
    });

    it('should create the creature', () => {
        expect(creature).toBeTruthy();
    });

    it('should draw itself', () => {
        const ctx = {rect: noop, fill: noop, stroke: noop, beginPath: noop, moveTo: noop, lineTo: noop};
        const canvasBeginPathSpy = spyOn(ctx, 'beginPath');
        const canvasFillSpy = spyOn(ctx, 'stroke');
        const canvasLineToSpy = spyOn(ctx, 'lineTo');
        const canvasMoveToSpy = spyOn(ctx, 'moveTo');

        creature.draw(ctx);

        expect(canvasBeginPathSpy).toHaveBeenCalledTimes(2);
        expect(canvasFillSpy).toHaveBeenCalledTimes(2);
        expect(canvasLineToSpy).toHaveBeenCalledTimes(4);
        expect(canvasMoveToSpy).toHaveBeenCalledTimes(2);
    });

    it('should get all values correctly', () => {
        expect(creature.getLocation()).toEqual(new Location(10, 10));
        expect(creature.getMovementDirections()).toEqual({Up: false, Down: false, Left: false, Right: false});
        expect(creature.getHalfSize()).toEqual(5);
        expect(creature.getSpeed()).toEqual(2);
    });

    it('should move up correctly', () => {
        let movementDirections;
        const moveSpy = spyOn(creature.getLocation(), 'moveUp');
        creature.moveUp();
        expect(moveSpy).toHaveBeenCalledTimes(0);

        creature.startUp();
        movementDirections = creature.getMovementDirections();
        creature.moveUp();

        expect(movementDirections.Up).toBe(true);
        expect(moveSpy).toHaveBeenCalledTimes(1);
        expect(moveSpy).toHaveBeenCalledWith(creature.getSpeed());

        creature.stopUp();
        movementDirections = creature.getMovementDirections();
        expect(movementDirections.Up).toBe(false);
        creature.moveUp();
        expect(moveSpy).toHaveBeenCalledTimes(1);
    });

    it('should move down correctly', () => {
        let movementDirections;
        const moveSpy = spyOn(creature.getLocation(), 'moveDown');
        creature.moveDown();
        expect(moveSpy).toHaveBeenCalledTimes(0);

        creature.startDown();
        movementDirections = creature.getMovementDirections();
        creature.moveDown();

        expect(movementDirections.Down).toBe(true);
        expect(moveSpy).toHaveBeenCalledTimes(1);

        creature.stopDown();
        movementDirections = creature.getMovementDirections();
        expect(movementDirections.Down).toBe(false);
        creature.moveDown();
        expect(moveSpy).toHaveBeenCalledTimes(1);
    });

    it('should move left correctly', () => {
        let movementDirections;
        const moveSpy = spyOn(creature.getLocation(), 'moveLeft');
        creature.moveLeft();
        expect(moveSpy).toHaveBeenCalledTimes(0);

        creature.startLeft();
        movementDirections = creature.getMovementDirections();
        creature.moveLeft();

        expect(movementDirections.Left).toBe(true);
        expect(moveSpy).toHaveBeenCalledTimes(1);

        creature.stopLeft();
        movementDirections = creature.getMovementDirections();
        expect(movementDirections.Left).toBe(false);
        creature.moveLeft();
        expect(moveSpy).toHaveBeenCalledTimes(1);
    });

    it('should move right correctly', () => {
        let movementDirections;
        const moveSpy = spyOn(creature.getLocation(), 'moveRight');
        creature.moveRight();
        expect(moveSpy).toHaveBeenCalledTimes(0);

        creature.startRight();
        movementDirections = creature.getMovementDirections();
        creature.moveRight();

        expect(movementDirections.Right).toBe(true);
        expect(moveSpy).toHaveBeenCalledTimes(1);

        creature.stopRight();
        movementDirections = creature.getMovementDirections();
        expect(movementDirections.Right).toBe(false);
        creature.moveRight();
        expect(moveSpy).toHaveBeenCalledTimes(1);
    });

    it('should move the correct distance', () => {
        const moveDist = 1;
        const moveSpyUp = spyOn(creature.getLocation(), 'moveUp');
        const moveSpyDown = spyOn(creature.getLocation(), 'moveDown');
        const moveSpyLeft = spyOn(creature.getLocation(), 'moveLeft');
        const moveSpyRight = spyOn(creature.getLocation(), 'moveRight');

        creature.startUp();
        creature.startDown();
        creature.startLeft();
        creature.startRight();
        creature.moveUp(moveDist);
        creature.moveDown(moveDist);
        creature.moveLeft(moveDist);
        creature.moveRight(moveDist);

        expect(moveSpyUp).toHaveBeenCalledTimes(1);
        expect(moveSpyUp).toHaveBeenCalledWith(moveDist);
        expect(moveSpyDown).toHaveBeenCalledTimes(1);
        expect(moveSpyDown).toHaveBeenCalledWith(moveDist);
        expect(moveSpyLeft).toHaveBeenCalledTimes(1);
        expect(moveSpyLeft).toHaveBeenCalledWith(moveDist);
        expect(moveSpyRight).toHaveBeenCalledTimes(1);
        expect(moveSpyRight).toHaveBeenCalledWith(moveDist);
    });
});
