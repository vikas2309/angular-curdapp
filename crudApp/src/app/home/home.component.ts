import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CommonService } from '../common.service';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  UserForm: any;
  UserData: any;
  constructor( private fb : FormBuilder, private service: CommonService) {
    this.UserForm = this.fb.group({
      id:[''],
      UserName:[],
      UserEmail:[],
      UserMobile:[],
      UserAge:[]
    });

    this.getData();
  }

  submitData(){
    var type = this.UserForm.value.id ? 'Update' : 'Add';
    this.SubmitForm(type);
  }

  async SubmitForm(type: any){
    if(type === 'Add'){
      var data = await this.service.AddData(this.UserForm.value).toPromise();
      alert("Data Added Successfully");
    }
    else{
      var data = await this.service.UpdateData(this.UserForm.value.id, this.UserForm.value).toPromise();
      alert("Data Updated Successfully");
    }
    this.getData();
    this.UserForm.reset();    
  }

  async getData(){
    var data = await this.service.GetData().toPromise();
    console.log("Data from API", data);
    if(data){
      this.UserData = data;
    }
  }

  async getDetailById(id: any){
    var data = await this.service.GetDetailById(id).toPromise();
    console.log("Detail by ID from API", data);
    if(data){
      this.UserForm.patchValue({
        id: data.id,
        UserName: data.UserName,
        UserEmail: data.UserEmail,
        UserMobile: data.UserMobile,
        UserAge: data.UserAge
      });
    }
  }

  async deleteData(id: any){
    if(confirm('Are you sure you want to delete this record?')){
      await this.service.DeleteData(id).toPromise();
      alert('Data Deleted Successfully');
      this.getData();
    }
  }
}
