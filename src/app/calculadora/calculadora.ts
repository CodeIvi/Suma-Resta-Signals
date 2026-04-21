import {Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-calculadora',
  imports: [],
  templateUrl: './calculadora.html',
})
export class Calculadora {

  constructor() {
    if(!this.autoUpdated){
    effect(()=>{
      console.log("efecto1")
      console.log(this.total())
    })
  }

    effect(()=>{
      console.log("efecto2")
      console.log(this.total());
    })

  }

  autoUpdated = false;
  price = 100;
  quantity = signal<number>(0);

  total = computed(()=> {
    console.log("computed signal: ejecutado")
    if(this.autoUpdated){
     return this.price * this.quantity()

    }else{
      return 0;

    }
})

  plus(){
    this.quantity.update(value =>value + 1);
    this.autoUpdated = true;
  }

  minus(){
    this.quantity.update(value => value -1);
  }


}
