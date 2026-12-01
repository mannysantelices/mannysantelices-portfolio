import { Component } from '@angular/core';

import { HOME_LABS } from './home.copy';

/** Homepage lab projects, each linked to a static demo. */
@Component({
  selector: 'app-lab-band',
  templateUrl: './lab-band.html',
})
export class LabBand {
  protected readonly labs = HOME_LABS;
}
