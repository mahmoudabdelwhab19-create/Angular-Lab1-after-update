import { Component, signal ,ChangeDetectorRef } from '@angular/core';
import { Slide } from '../models/slide';
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  Photos : Slide ;
  index : number = 0;
  timer : any;
  buttons = [
    { label: 'Display', color: '#007bff', action: () => this.Display() },
    { label: 'Stop', color: '#ff0000', action: () => this.stop() },
    { label: 'Next', color: '#21d10a', action: () => this.next() },
    { label: 'Previous', color: '#ffbb00', action: () => this.previous() }
  ];
  
  constructor(private c : ChangeDetectorRef){
    this.Photos = new Slide([
  'https://wallup.net/wp-content/uploads/2018/10/06/863821-cute-animal-kitty-baby.jpg',
  'https://tse2.mm.bing.net/th/id/OIP.Aurt0U8JVGj5gtVmcKPOAAHaEo?cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  'https://thfvnext.bing.com/th/id/OIP.4ku_Rns_x8om9mdgedWHHAHaFj?o=7&cb=thfvnextfalconrm=3&rs=1&pid=ImgDetMain&o=7&rm=3',
  'https://tse1.mm.bing.net/th/id/OIP.K452PKyJLzYAqcOejAgHmAHaGB?cb=thfvnextfalcon&rs=1&pid=ImgDetMain&o=7&rm=3',
  'https://i.pinimg.com/474x/0c/36/74/0c36743d4b020b2d5e6c1f617b4bd051--gift-baskets-cat-basket.jpg' 
])     
  }
        next() {
            this.index++;
            if(this.index >= this.Photos.imageUrl.length){
                this.index = 0;
            }
            this.c.detectChanges();
        }
         Display(){
           clearInterval(this.timer);

         this.timer = setInterval(()=>{
          console.log(this.index)
            this.next();
        },1000)
        
        }
      previous() {
            this.index--;
            if(this.index < 0){
                this.index = this.Photos.imageUrl.length - 1;
            }
        }
        stop(){
          clearInterval(this.timer);
        }
      }
