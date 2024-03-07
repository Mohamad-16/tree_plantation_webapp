// Copyright 2023 HMSPL
/**
 * (HmFileUpload - TypeScript)
 *
 * @author COE
 */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, forwardRef } from '@angular/core';
import { ControlValueAccessor, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { CommonService } from '@app/Services/Common/common.service';
import { ApiService } from '@app/api.service';
import { HmIcon } from '@app/shared/HmIcon/HmIcon';
import { HmLabel } from '@app/shared/HmLabel/HmLabel';
import { HmProgressBar } from '@app/shared/HmProgressBar/HmProgressBar';
import { environment } from 'environments/environment';


@Component({
  selector: 'HmFileUpload',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HmProgressBar,
    HmLabel,
    HmIcon
  ], providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => HmFileUpload),
      multi: true
    }
  ],
  templateUrl: './HmFileUpload.html',
})
export class HmFileUpload implements ControlValueAccessor, OnChanges {
  @Input() transform: string = 'normal'; // Label text transforms: capitalize | uppercase | lowercase | normal
  @Input() fontSize: string = 'sm'; // Label text sizes: xs | sm | base | lg | xl | xxl | xxxl | xxxxl
  @Input() fontWeight: string = '400'; // Label text fontweights: 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900
  @Input() color: string = ''; // Label text color
  @Output() onUpload: EventEmitter<any> = new EventEmitter();
  @Output() onImageUpload: EventEmitter<any> = new EventEmitter();
  @Output() onMoreMenuOption: EventEmitter<any> = new EventEmitter();
  @Output() errorEvent: EventEmitter<any> = new EventEmitter();
  @Input() isMultiple: boolean = false; // True means supports multiple file upload
  @Input() maxFileCount: number = 1;
  @Input() accept: string = ''; // File content type: image/* | application/pdf etc
  @Input() maxSize: number = 5; // Maximum size of file in MB
  @Input() fileType: string = '';
  @Input() fileUploadUniqueName: string = 'file-upload';
  @Input() disableFile: boolean = false;
  @Input() isUpload: boolean = true
  @Input() disable: boolean = false
  @Input() fileData: any[] = [];
  @Input() linksData: any = [];
  @Input() allowedTypes: any = [];
  @Input() maxWidth: any
  @Input() maxHeight: any
  @Input() showUploadFile: boolean = true

  menuPosition: string = 'bottomRight'
  menuSizes: string = ''
  menuIconSizes: string = ''
  menucontainerWidthData: string = 'xs'
  menuVariants: string = ''
  menuIconColor: string = ''
  sourceImageAvatar: string =
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80';

  sourceImageMoreMenu = 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'

  fileList: Array<any> = [];
  previewList: Array<any> = [];
  errorMessage: string = '';

<<<<<<< HEAD
  ngOnChanges(changes: SimpleChanges): void {
    this.fileData = this.fileData
    // console.log(this.fileData, "fileData")
=======





  constructor(private apiService: ApiService, private trimService: CommonService) { }

  onChange: any = () => { };
  onTouched: any = () => { };

  writeValue(value: any): void {
    if (value !== undefined) {
      this.fileData = value;
    }
>>>>>>> working
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disableFile = isDisabled;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['fileData']) {
      this.writeValue(this.fileData);
      console.log("this");

    }
  }

  /**
   * selected the data using data object param from selectedData
   * @param {Event} e
   * @param {object} data
   */




  uploadFileByClick(event: any) {
    let files = event.target.files;
<<<<<<< HEAD
    // console.log(files);
    
    let error=[]
    files=Array.from(files).filter((element:any,index:any) => {
      if (this.allowedTypes.includes(element.type)) {
        return element
      }
      else{
        error.push(index)
      }
      
    });

    if (error.length != 0) {
      const error = this.allowedTypes.join(',')
      let errorMessage = '"Please upload ' + error + ' format only'
      this.errorEvent.emit(errorMessage)
    }
    
    
=======
>>>>>>> working
    if (files && files.length > 0) {
      // Check if the maximum file count has been reached
      if (this.isMultiple && this.fileData.length + files.length > this.maxFileCount) {
        this.errorMessage = `Maximum file count (${this.maxFileCount}) exceeded`;
        this.errorEvent.emit(this.errorMessage);
        return;
      }

      // Handle only the first file if isMultiple is false and a file is already uploaded
      if (!this.isMultiple && this.fileData.length >= 1 && files.length > 1) {
        this.errorMessage = 'Only one file can be uploaded';
        this.errorEvent.emit(this.errorMessage);
        files = [files[0]]; // Process only the first file
      }

      let error = [];
      files = Array.from(files).filter((element: any, index: any) => {
        if (this.allowedTypes.includes(element.type)) {
          return element;
        } else {
          error.push(index);
        }
      });

      if (error.length != 0) {
        const errorTypes = this.allowedTypes.join(',');
        this.errorMessage = `Please upload files with ${errorTypes} format only`;
        this.errorEvent.emit(this.errorMessage);
      }

      if (files.length > 0) {
        this.handleFiles(files);
      }
    }
  }


  /**
   * Determines whether drag over on
   * @param event 
   */
  onDragOver(event: DragEvent) {
    event.preventDefault();
  }

  /**
   * Determines whether drop on
   * @param event 
   */
  onDrop(event: DragEvent) {
    event.preventDefault();
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.uploadFileByClick({ target: { files } });
      // this.handleFiles(files);
    }
  }

  /**
   * Mores menu event
   * @param event 
   */
  removeFile(item: any) {
<<<<<<< HEAD
    // console.log(item)
    this.fileList.splice(this.fileList.findIndex((element: any) => element.name === item.fileName), 1);
=======
    console.log(item)
    this.fileList.splice(this.fileList.findIndex((element: any) => element.fileName === item.fileName), 1);
>>>>>>> working
    this.fileData.splice(this.fileData.findIndex((element: any) => element.fileName === item.fileName), 1);
    this.onUpload.emit(this.fileData);
  }

  uploadById() {
    let fileInput = document.getElementById(this.fileUploadUniqueName);
    if (fileInput)
      fileInput.click();
    else{
      // console.log('ERROR: cannot find file input');
    }
  }

  trimPrefix(value: any): string {
    return this.trimService.removePrefix(value, 'uploads/')
  }


  /**
   * Handles files
   * @param files 
   */

  handleFiles(files: FileList) {
    this.errorMessage = '';

    Array.from(files).forEach(file => {
      const fileSize = Number((file.size / 1024 ** 2).toFixed(2));
      if (this.allowedTypes.includes(file.type)) {
        if (file.type.startsWith('image/')) {
          // Check maximum width and height for image files
          const image = new Image();
          image.onload = () => {
            if (image.width > this.maxWidth || image.height > this.maxHeight) {
              this.errorMessage = `Max Image  ${this.maxWidth}px X (${this.maxHeight}px)`;
              return;
            }
            this.addFileToList(file, fileSize);
          };
          image.src = URL.createObjectURL(file);
        } else {
          // For non-image files, simply add to the list
          this.addFileToList(file, fileSize);
        }
      } else {
        this.errorMessage = `File type (${file.type}) is not allowed`;
      }
    });
  }

  async addFileToList(file: File, fileSize: number) {
    console.log("Files", file)
    const formData = new FormData();
    if (fileSize <= this.maxSize) {
      const baseUrl = environment.imageApiUrl;
      const response = await this.apiService.uploadImage(file)
      if (response) {
        let fileObj = {
          fileName: response.fileName
        }
        if (!this.isMultiple && this.fileData.length > 0) {
          this.fileData = [];
          this.fileList = []
        }
        if (Array.isArray(this.fileData)) {
          // `this.fileData` is an array, safe to push values into it
          this.fileData.push(fileObj);
          this.fileList.push(fileObj);
        } else {
          console.error('fileData is not an array:', this.fileData);
        }
        

      }

    } else {
      this.errorMessage = this.fileList.length ? `Some files exceed the size limit ${this.maxSize} MB. Please check and re-upload` : `File size must be ${this.maxSize} MB or lower`;
    }
    this.onImageUpload.emit(this.fileData);
    this.onUpload.emit(this.fileList);
  }



  /**
   * To get the file size with unit
   * @param file selected file
   * @returns size with unit
   */

  getFileSize(file: File): string {
    const units = ['bytes', 'KB', 'MB'];
    let l = 0,
      n = parseInt(file.size.toString(), 10) || 0;
    while (n >= 1024 && ++l) {
      n = n / 1024;
    }
    return n.toFixed(n < 10 && l > 0 ? 1 : 0) + ' ' + units[l];
  }

  moreMenuClickEvent(e: any) {
    // console.log(e);
    this.onMoreMenuOption.emit(e)
  }


  /**
   * Transform types of hm file upload component
   */
  transformTypes: transformTypes = {
    capitalize: 'capitalize',
    uppercase: 'uppercase',
    lowercase: 'lowercase',
    normal: 'normal-case',
  };

  /**
   * Font sizes of hm file upload component
   */
  fontSizes: fontSizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    xxl: 'text-2xl',
    xxxl: 'text-3xl',
    xxxxl: 'text-4xl',
    xxxxxl: 'text-5xl',
    xxxxxxl: 'text-6xl',
  };

  /**
   * Font weights of hm file upload component
   */
  fontWeights: any = {
    100: 'font-thin',
    200: 'font-extralight',
    300: 'font-light',
    400: 'font-normal',
    500: 'font-medium',
    600: 'font-semibold',
    700: 'font-bold',
    800: 'font-extrabold',
    900: 'font-black',
  };
}

interface transformTypes {
  [capitalize: string]: string;
  uppercase: string;
  lowercase: string;
  normal: string;
}

interface fontSizes {
  [xs: string]: string;
  sm: string;
  base: string;
  lg: string;
  xl: string;
  xxl: string;
  xxxl: string;
  xxxxl: string;
}

interface fontWeights {
  [key: string]: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
}
