import { Injectable } from '@angular/core';
import { Location } from '../../map/location';
import { Creature } from '../../map-object/creature/creature';
import { BoundingBox } from '../../map-object/creature/bounding-box';
import { PathfindingNode } from './pathfinding-node';
import { Vector } from '../../../import/vector/vector';
import { MathService } from '../math/math.service';

@Injectable({
    providedIn: 'root'
})
export class PathfinderService {
    closed: PathfindingNode[];
    end: Location;
    open: PathfindingNode[];
    start: Location;
    targetNode: PathfindingNode;

    constructor() {
        this.reset();
    }

    findPath(
        startLocation: Location,
        endLocation: Location,
        creatures: Creature[],
        mapObjects: BoundingBox[]
    ) {
        let q: PathfindingNode;

        this.reset();
        this.roundStartAndEndLocations(startLocation, endLocation);
        this.open.push(new PathfindingNode(startLocation, null));

        while (this.open.length > 0) {
            this.sortOpenList();
            q = this.open.shift();
            this.checkSuccessors(q);
        }

        this.reset();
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

    private buildSuccessorList(q: PathfindingNode) {
        return [
            new PathfindingNode(
                new Location(q.location.x - 1, q.location.y - 1),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x, q.location.y - 1),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x + 1, q.location.y - 1),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x - 1, q.location.y),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x + 1, q.location.y),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x - 1, q.location.y + 1),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x, q.location.y + 1),
                q
            ),
            new PathfindingNode(
                new Location(q.location.x + 1, q.location.y + 1),
                q
            ),
        ];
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
    private checkSuccessors(q: PathfindingNode) {
        const successors = this.buildSuccessorList(q);

        successors.some((node: PathfindingNode) => {
            if (node.location.x === this.end.x && node.location.y === this.end.y) {
                this.open.length = 0;
                this.targetNode = node;

                return true;
            } else {
                this.calculateHAndGValues(node, q);

                if (this.skipThisNode(node, this.open)) {
                    node.remove = true;
                }

                if (this.skipThisNode(node, this.closed)) {
                    node.remove = true;
                }

                if (!node.remove) {
                    this.open.push(node);
                }
            }
        });

        this.closed.push(q);
    }

    private skipThisNode(checkNode: PathfindingNode, checkList: PathfindingNode[]): boolean {
        checkList.forEach((openNode: PathfindingNode) => {
            if (checkNode.location.x === openNode.location.x &&
                checkNode.location.y === openNode.location.y &&
                openNode.getF() < checkNode.getF()) {
                return true;
            }
        });

        return false;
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
    private sortOpenList(): PathfindingNode {
        this.open.sort((a: PathfindingNode, b: PathfindingNode) => {
            return a.getF() - b.getF();
        });

        return this.open[0];
    }
}
