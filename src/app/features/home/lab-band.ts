import { Component } from '@angular/core';

import { HOME_AGENTWORLD, HOME_LAB } from './home.copy';

/** Homepage lab projects, each linked to a static demo. */
@Component({
  selector: 'app-lab-band',
  templateUrl: './lab-band.html',
})
export class LabBand {
  protected readonly lab = HOME_LAB;
  protected readonly agentworld = HOME_AGENTWORLD;
}
