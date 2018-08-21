import { Injectable } from '@angular/core';
import {CreatureService} from '../creature/creature.service';

@Injectable({
    providedIn: 'root'
})
export class CombatService {

    constructor(private creatureService: CreatureService) {}

    playerAttack() {
        this.creatureService.getPlayer().attack();
    }
}
