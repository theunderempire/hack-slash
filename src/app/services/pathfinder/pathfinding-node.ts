import { Location } from '../../map/location';

export class PathfindingNode {
    public h: number;
    public g: number;
    public skip: boolean;

    /**
     * A node used to calculate a path in the A* algorithm
     * @param location
     */
    constructor(public location: Location, public parent: PathfindingNode) {
        this.h = 0;
        this.g = 0;
        this.skip = false;
    }

    /**
     * Returns the f value, which is h + g
     */
    getF() {
        return this.h + this.g;
    }
}
