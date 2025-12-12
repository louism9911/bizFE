import { Component } from '@angular/core';
import { BusinessData } from '../../services/business-data';
import { RouterOutlet, RouterModule } from '@angular/router';
import { WebService } from '../../services/web-service';


@Component({
  selector: 'app-businesses',
  providers: [BusinessData, WebService],
  imports: [ RouterOutlet, RouterModule ],
  templateUrl: './businesses.html',
  styleUrl: './businesses.less',
})

export class Businesses {
  business_list: any = [];
  page: number = 1;

  constructor(protected businessData: BusinessData, private webService: WebService) {}

  previousPage() {
    if (this.page > 1) {
      this.page = this.page -1
      sessionStorage['page'] = this.page;  
      this.webService.getBusinesses(this.page).subscribe((response: any) => {
      this.business_list = response;
    })
    }
  }
  nextPage() {
    if (this.page < this.businessData.getLastPageNumber()){
      this.page = this.page +1
      sessionStorage['page'] = this.page;
      this.webService.getBusinesses(this.page).subscribe((response: any) => {
      this.business_list = response;
    })

    }
  }

  ngOnInit() {
    if (sessionStorage['page']) {
      this.page = Number(sessionStorage['page']);
    }
    //this.business_list = 
           // this.businessData.getBusinesses(this.page);
    this.webService.getBusinesses(this.page).subscribe((response: any) => {
      this.business_list = response;
    })
  }

}
