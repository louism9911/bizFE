import { Injectable } from '@angular/core';
import jsonData from '../../assets/businesses.json'
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BusinessData {
  pageSize: number = 3;

  constructor( private http: HttpClient) { }

  getBusinesses(page:number) {
    let pageStart = (page - 1) * this.pageSize;
    let pageEnd = pageStart + this.pageSize;
    return jsonData.slice(pageStart, pageEnd);
  }
  getLastPageNumber(){
    return Math.ceil(jsonData.length / this.pageSize);
  }
  getBusiness(id:any){
    let dataToReturn: any[] = [];
    jsonData.forEach( function(business){
      if (business._id.$oid == id){
        dataToReturn.push(business);
      }
    })
    return dataToReturn;
  }
  getLoremIpsum(paragraphs: number): Observable<any> {
    const API_key = 'AScI6wqvD6kQj5sVbCfkOw==yQHrAqaY81wnL9qg';
    const endpoint = `https://api.api-ninjas.com/v1/loremipsum?paragraphs=${paragraphs}`;
    return this.http.get<any>(endpoint, { headers: { 'X-Api-Key': API_key } });
  }
  getCurrentWeather(lat:number, lon:number) {
    const API_key = "98a2a4fee3894c538b99ac584dc55be2";
    return this.http.get<any>(
      'https://api.openweathermap.org/data/2.5/' +
        'weather?lat=' + lat + '&lon=' + lon + '&units=metric&appid=' + API_key)
  }
  getTemperatureColour(temp: number) {
    if (temp <= 5) return "#0000ff";
    else if (temp <= 12) return "#00ff00";
    else if (temp <= 17) return "#ffff00";
    else if (temp <= 25) return "#ff7f00";
    else return "#ff0000"
    }
  populateReviews() {
    let loremIpsum: String = "";
    let dummyReview: any = {};

    this.getLoremIpsum(1).subscribe( (response: any) =>{
      loremIpsum = response.text;

      jsonData.forEach( function(business){
        let numReviews = Math.floor(Math.random() * 10);
        for (var i = 0; i < numReviews; i++) {
          let textSize = Math.floor( Math.random() * 290 + 10);
          let availableLength = Math.max(loremIpsum.length - textSize, 0);
          let textStart = Math.floor(Math.random() * (availableLength + 1));
          let textEnd = textStart + textSize;
          dummyReview = {
            'username' : 'User' + Math.floor( Math.random() * 9999 + 1),
            'comment' : loremIpsum.slice(textStart, textEnd),
            'stars' : Math.floor( Math.random() * 5 + 1)
          };
          business['reviews'].push(dummyReview);
        }
      })
    })
    }

    postReview(id: any, review: any) {
      let newReview = {
        'user': review.user,
        'comment': review.comment,
        'rating': review.rating
      };
      jsonData.forEach( function(business) {
        if (business._id.$oid == id) {
          business['reviews'].push(newReview);
        }
      });
    }
  }

