import {Injectable} from '@angular/core';
import {PlayerService} from '../creatures/player.service';
import {KeyCodes} from '../key-codes.enum';

@Injectable({
    providedIn: 'root'
})
export class InputService {

    constructor(private playerService: PlayerService) {}
    //
    // handleKeyUpEvent(event: KeyboardEvent) {
    //     switch (event.keyCode) {
    //         case KeyCodes.MOVE_UP:
    //             break;
    //     }
    // }

    handleKeyDownEvent(event: KeyboardEvent) {
        switch (event.keyCode) {
            case KeyCodes.MOVE_UP:
                this.playerService.moveUp();
                break;
            case KeyCodes.MOVE_DOWN:
                this.playerService.moveDown();
                break;
        }
    }
}
