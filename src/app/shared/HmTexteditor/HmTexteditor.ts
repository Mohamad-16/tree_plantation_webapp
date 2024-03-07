import {  Component , EventEmitter, Input, Output} from "@angular/core";
import { Editor, toHTML } from "ngx-editor";



@Component({
  selector: 'HmTexteditor',
  templateUrl: './HmTexteditor.html',
  styleUrls: ['./HmTexteditor.css']
})

export class HmTexteditor{
  editor!: Editor;
  @Input() html!: any;
  @Output() onChangeEmit: EventEmitter<any> = new EventEmitter();
  ngOnInit(): void {
    this.editor = new Editor();
  }

  // make sure to destory the editor
  ngOnDestroy(): void {
    this.editor.destroy();
  }

  change(){
    this.onChangeEmit.emit(this.html)
<<<<<<< HEAD
    // console.log(this.html);
=======
>>>>>>> working
    
  }
    
}