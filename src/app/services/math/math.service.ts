import { Injectable } from '@angular/core';
import {Location} from '../../map/location';

@Injectable({
  providedIn: 'root'
})
export class MathService {
    // From https://stackoverflow.com/questions/2259476/rotating-a-point-about-another-point-2d
    static rotatePoint(pivotPoint: Location, pointToRotate: Location, angle: number) {
        const s = Math.sin(angle);
        const c = Math.cos(angle);

        // translate point back to origin:
        pointToRotate.x -= pivotPoint.x;
        pointToRotate.y -= pivotPoint.y;

        // rotate point
        const xNew = pointToRotate.x * c - pointToRotate.y * s;
        const yNew = pointToRotate.x * s + pointToRotate.y * c;

        // translate point back:
        pointToRotate.x = xNew + pivotPoint.x;
        pointToRotate.y = yNew + pivotPoint.y;

        return pointToRotate;
    }

    static getDistanceBetweenLocations(a: Location, b: Location): number {
    return Math.sqrt(
            Math.pow( (b.x - a.x), 2) + Math.pow((b.y - a.y), 2)
        );
    }
}
