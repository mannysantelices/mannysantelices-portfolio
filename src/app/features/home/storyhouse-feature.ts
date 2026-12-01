import { Component } from '@angular/core';

import { HOME_STORYHOUSE } from './home.copy';

@Component({
  selector: 'app-storyhouse-feature',
  templateUrl: './storyhouse-feature.html',
})
export class StoryhouseFeature {
  protected readonly storyhouse = HOME_STORYHOUSE;
}
