import { Injectable } from '@angular/core';
import { Location } from '../../map/location';
import { Creature } from '../../map-object/creature/creature';
import { BoundingBox } from '../../map-object/creature/bounding-box';
import { PathfindingNode } from './pathfinding-node';
import { Vector } from '../../../import/vector/vector';
import { MathService } from '../math/math.service';
import { CanvasGlobalsService } from '../../canvas-globals.service';

@Injectable({
    providedIn: 'root'
})
export class PathfinderService {
    closed: PathfindingNode[];
    end: Location;
    open: PathfindingNode[];
    start: Location;
    targetNode: PathfindingNode;

    constructor(private canvasGlobals: CanvasGlobalsService) {
        this.reset();
    }

    findPath(
        movingCreature: Creature,
        targetCreature: Creature,
        creatures: Creature[],
        mapObjects: BoundingBox[]
    ): PathfindingNode[] {
        let q: PathfindingNode;
        let path;

        this.roundStartAndEndLocations(
            movingCreature.getLocation(),
            targetCreature.getLocation()
        );
        this.open.push(new PathfindingNode(this.start, null));

        while (this.open.length > 0) {
            this.sortOpenList();
            q = this.open.shift();
            this.checkSuccessors(q, 20, movingCreature.getLineOfSight());
            this.closed.push(q);
        }

        path = this.getPath();
        this.reset();

        return path;
    }

    /**
     * Resets the service
     */
    reset() {
        this.closed = [];
        this.end = null;
        this.open = [];
        this.start = null;
        this.targetNode = null;
    }

    private buildSuccessorList(q: PathfindingNode, speed: number) {
        const successors = [
            new PathfindingNode(
                new Location(q.location.x - speed, q.location.y - speed),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x, q.location.y - speed),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x + speed, q.location.y - speed),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x - speed, q.location.y),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x + speed, q.location.y),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x - speed, q.location.y + speed),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x, q.location.y + speed),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x + speed, q.location.y + speed),
                q
            ),
        ];

        return successors.filter((node: PathfindingNode) => {
            return node.location.x >= 0 &&
            node.location.y >= 0 &&
            node.location.x < this.canvasGlobals.canvasWidth &&
            node.location.y < this.canvasGlobals.canvasHeight;
        });
    }

    /**
     * Calculates the h and g values of the passed node
     * @param node
     */
    private calculateHAndGValues(node: PathfindingNode, q: PathfindingNode) {
        node.g = q.g + MathService.getDistanceBetweenLocations(node.location, q.location);
        node.h = MathService.getDistanceBetweenLocations(this.end, node.location);
    }

    /**
     * Generates the 8 successors of the passed node q
     */
    private checkSuccessors(q: PathfindingNode, speed: number, lineOfSight: number) {
        const successors = this.buildSuccessorList(q, speed);

        successors.some((node: PathfindingNode) => {
            if (this.nodeIsWithinAMove(node, speed)) {
                this.open.length = 0;
                this.targetNode = node;

                return true;
            } else {
                this.calculateHAndGValues(node, q);

                if (this.skipThisNode(node, this.open)) {
                    node.skip = true;
                }

                if (this.skipThisNode(node, this.closed)) {
                    node.skip = true;
                }

                if (node.getF() > lineOfSight) {
                    node.skip = true;
                }

                if (!node.skip) {
                    this.open.push(node);
                }
            }
        });
    }

    private getPath() {
        const path = [];
        let thisNode: PathfindingNode;

        if (this.targetNode) {
            thisNode = this.targetNode;

            while (thisNode) {
                path.push(thisNode);
                thisNode = thisNode.parent;
            }
        }

        return path;
    }

    /**
     * Returns true if the passed node is within speed of the target
     * @param node
     * @param speed
     */
    private nodeIsWithinAMove(node: PathfindingNode, speed: number): boolean {
        return node.location.x <= (this.end.x + speed) &&
        node.location.x >= (this.end.x - speed) &&
        node.location.y <= (this.end.y + speed) &&
        node.location.y >= (this.end.y - speed);
    }

    private skipThisNode(successorNode: PathfindingNode, checkList: PathfindingNode[]): boolean {
        let skipNode = false;

        checkList.some((checkNode: PathfindingNode) => {
            if (successorNode.location.x === checkNode.location.x &&
                successorNode.location.y === checkNode.location.y &&
                checkNode.getF() < successorNode.getF()) {
                skipNode = true;

                return true;
            }
        });

        return skipNode;
    }

    /**
     * Rounds the start and end locations so we are working with even numbers
     * @param start
     * @param end
     */
    private roundStartAndEndLocations(start: Location, end: Location) {
        const startVec = new Vector(start.x, start.y);
        const endVec = new Vector(end.x, end.y);
        const difference = endVec.subtract(startVec);

        if (difference.x > 0) {
            start.x = Math.ceil(start.x);
            end.x = Math.floor(end.x);
        } else {
            start.x = Math.floor(start.x);
            end.x = Math.ceil(end.x);
        }

        if (difference.y > 0) {
            start.y = Math.ceil(start.y);
            end.y = Math.floor(end.y);
        } else {
            start.y = Math.floor(start.y);
            end.y = Math.ceil(end.y);
        }

        this.start = start;
        this.end = end;
    }

    /**
     * Returns the node with the lowest F cost from the open array
     */
    private sortOpenList() {
        this.open.sort((a: PathfindingNode, b: PathfindingNode) => {
            return a.getF() - b.getF();
        });
    }
}
