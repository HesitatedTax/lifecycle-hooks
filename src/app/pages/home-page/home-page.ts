import { afterNextRender, afterRenderEffect, Component, effect, OnInit, signal } from '@angular/core';
import { Title } from '../../components/title/title';

const log = (...messages:string[])=>{
  console.log(`${messages[0]} %c${messages.slice(1).join(', ')} `, 'color: #bada55');
}


@Component({
  selector: 'app-home-page',
  imports: [Title],
  templateUrl: './home-page.html',
})
export class HomePage implements OnInit{

  traditionalProperty = 'Luis';
  signalProperty = signal('LuisE');

  constructor(){
    log('Constructor')

    // setTimeout(()=>{
    //   this.signalProperty.set('Juan Carlos');
    // }, 2000);
  }

  changeTraditional(){
    this.traditionalProperty = 'Luis Enrique ';
  }

  changeSignal(){
    this.signalProperty.set('Luis Enrique');
  }

  basicEffect = effect(( onCleanup) => {
    log('effect','Disparar efectos secundarios')
  
    onCleanup(()=>{
      log('onCleanup', 'Se ejecuta cuando el efecto se va a destruir');
      });
  });
  
  ngOnInit(){
    log(
      'ngOnInit',
      "Runs once after Angular has initialized all the component's inputs."
    );
  }
  ngOnChanges(){
    log(
      'ngOnChanges',
      "Runs every time the component's inputs have changed."
    );
  }
  ngDoCheck(){
    log(
      'ngDoCheck',
      "Runs every time this component is checked for changes."
    );
  }	
  ngAfterContentInit(){
    log(
      'ngAftherContentInit',
      "Runs once after the component's content has been initialized."
    );
  }	
  ngAfterContentChecked(){
    log(
      'ngAfterContentChecked',
      "Runs every time this component content has been checked for changes.	"
    );
  }	
  ngAfterViewInit(){
    log(
      'ngAftherViewInit',
      "Runs once after the component's view has been initialized."
    );
  }	
  ngAfterViewChecked(){
    log(
      'ngAftherViewChecked',
      "Runs every time the component's view has been checked for changes."
    );
  }
  ngOnDestroy(){
    log(
      'ngOnDestroy',
      "Runs once before the component is destroyed."
    );
  }
  aftherNextRenderEffect = afterNextRender(()=>{
    log('aftherNextRender',
      "Runs once the next time that all components have been rendered to the DOM."
    );
  })
  aftherRenderEffect = afterRenderEffect(()=>{
    log('afterRender',
      "Runs every time all components have been rendered to the DOM."
    );
  })
 }
