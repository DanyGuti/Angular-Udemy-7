import {
  Component,
  OnChanges,
  OnInit,
  afterNextRender,
  afterRender,
  effect,
  signal,
} from '@angular/core';
import { TitleComponent } from '../../components/title/title.component';

const log = (...messages: string[]) => {
  console.log(
    `${messages[0]} %c${messages.slice(1).join(', ')}`,
    'color:#bada55'
  );
};

@Component({
  selector: 'home-page-component',
  imports: [TitleComponent],
  templateUrl: './home-page.component.html',
})
export class HomePageComponent implements OnInit, OnChanges {
  constructor() {
    // Called when mounting the component
    log('Constructor llamado.');
    setTimeout(() => {
      this.signalProperty.set('Guty');
    }, 2000);
  }
  traditionalProperty = 'Daniel';
  signalProperty = signal('Daniel');

  basicEffect = effect((onCleanup) => {
    log('effect', 'Disparar efectos secundarios.');
    onCleanup(() => {
      log('onCleanup', 'Se ejecuta cuando el efecto se va a destruir.');
    });
  });
  changeTraditional() {
    this.traditionalProperty = 'Daniel Gutierrez';
  }
  changeSignal() {
    this.signalProperty.set('Daniel Gutierrez');
  }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    log(
      'ngOnInit',
      "Runs once after Angular has initialized all the component's inputs"
    );
  }
  ngDoCheck(): void {
    log('ngDoCheck', 'Runs every time this component is checked for changes.');
    //Called every time that the input properties of a component or a directive are checked. Use it to extend change detection by performing a custom check.
    //Add 'implements DoCheck' to the class.
  }
  ngOnChanges(): void {
    log('ngOnChanges', "Runs every time the component's inputs have changed.");
    //Called before any other lifecycle hook. Use it to inject dependencies, but avoid any serious work here.
    //Add '${implements OnChanges}' to the class.
  }
  ngAfterContentInit(): void {
    log(
      'ngAfterContentInit',
      "Runs once after the component's content has been initialized."
    );
    //Called after ngOnInit when the component's or directive's content has been initialized.
    //Add 'implements AfterContentInit' to the class.
  }
  ngAfterContentChecked(): void {
    log(
      'ngAfterContentChecked',
      'Runs every time this component content has been checked for changes.'
    );
    //Called after every check of the component's or directive's content.
    //Add 'implements AfterContentChecked' to the class.
  }
  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.
    log(
      'ngAfterViewInit',
      "Runs once after the component's view has been initialized."
    );
  }
  ngAfterViewChecked(): void {
    //Called after every check of the component's view. Applies to components only.
    //Add 'implements AfterViewChecked' to the class.
    log(
      'ngAfterViewChecked',
      "Runs every time the component's view has been checked for changes."
    );
  }
  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    log('ngOnDestroy', 'Runs once before the component is destroyed.');
  }
  afterNextRenderEffect = afterNextRender(() => {
    log(
      'afterNextRenderEffect',
      'Runs once the next time that all components have been rendered to the DOM.'
    );
  });
  afterRenderEffect = afterRender(() => {
    log(
      'afterRender',
      'Runs every time all components have been rendered to the DOM.'
    );
  });
}
