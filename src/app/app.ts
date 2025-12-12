import { Component} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Businesses } from './components/businesses/businesses';
import { Navigation } from './components/navigation/navigation';
import { BusinessData } from './services/business-data';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Businesses, Navigation],
  providers: [BusinessData],
  templateUrl: './app.html',
  styleUrl: './app.less'
})
export class App {
  protected readonly title = 'bizFE';

  constructor(private businessData: BusinessData){}

  ngOnInit() {
    this.businessData.populateReviews();
  }
}
