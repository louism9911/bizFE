import { Component } from '@angular/core';
import { BusinessData } from '../../services/business-data';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GoogleMapsModule } from '@angular/google-maps';
import { ReactiveFormsModule } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-business',
  imports: [CommonModule, GoogleMapsModule, ReactiveFormsModule],
  providers: [BusinessData, WebService],
  templateUrl: './business.html',
  styleUrl: './business.less',
})
export class Business {

  business_list: any;
  business_lat: any;
  business_lng: any;
  map_options: google.maps.MapOptions = {};
  map_locations: any[] = [];
  loremIpsum: any;
  temperature: any;
  weather: any;
  weatherIcon: any;
  weatherIconURL: any;
  temperatureColour: any;
  reviewForm : any;
  review_list: any;

  constructor ( private businessData: BusinessData,
                private route: ActivatedRoute, private formBuilder: FormBuilder,
                private webService: WebService ) {}
  
  ngOnInit() {
    this.reviewForm = this.formBuilder.group({
      user: ['', Validators.required],
      comment: ['', Validators.required],
      rating: 5
    })

    this.webService.getBusiness(this.route.snapshot.paramMap.get('id')).subscribe((response: any) => {
      this.business_list = [response];
      this.business_lat = this.business_list[0].location.coordinates[0];
      this.business_lng = this.business_list[0].location.coordinates[1];
      this.map_locations.push( {
        lat: this.business_lat, lng: this.business_lng
      });
      this.map_options = { 
          mapId: "DEMO_MAP_ID",
          center: {
            lat: this.business_lat,
            lng: this.business_lng
        },
        zoom: 12
      };
      this.businessData.getLoremIpsum(1)
        .subscribe((response: any) => {
          this.loremIpsum = response.text.slice(0,400);
      } );

      this.businessData.getCurrentWeather(
        this.business_lat, this.business_lng).subscribe((response: any) => {
        let weatherResponse =
          response['weather'][0]['description'];
        this.temperature = 
          Math.round(response['main']['temp']);
        this.weather = 
          weatherResponse[0].toUpperCase() +
            weatherResponse.slice(1);
        this.weatherIcon = response['weather'][0]['icon'];
        this.weatherIconURL =
          'https://openweathermap.org/img/wn/' +
          this.weatherIcon + '@4x.png';
        this.temperatureColour =
          this.businessData.getTemperatureColour(
            this.temperature)
        }
      )
    });
    this.webService.getReviews(this.route.snapshot.paramMap.get('id')).
      subscribe((response: any) => {
        this.review_list = response;
      });
  } 

  onSubmit() {
    this.webService.postReview(this.route.snapshot.paramMap.get('id'), this.reviewForm.value).
      subscribe((response: any) => {
        this.reviewForm.reset();
        this.webService.getReviews(this.route.snapshot.paramMap.get('id')).
            subscribe((response: any) => {
              this.review_list = response;
          });
      });
  }

  isInvalid(control: any) {
    return this.reviewForm.controls[control]. invalid &&
            this.reviewForm.controls[control].touched;
  }

  isUntouched(){
    return this.reviewForm.controls.user.pristine ||
            this.reviewForm.controls.comment.pristine;
  }

  isIncomplete(){
    return this.isInvalid('user') ||
            this.isInvalid('comment') ||
            this.isUntouched();
  }

}
