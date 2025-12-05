import {v4 as uuidv4} from 'uuid';
//describe single datatypes, an custom datatype
export type statusType = "pending"|"active"|"finished";
export type userRoleType = "architect"|"engineer"|"developer";
//describe object datatypes, an custom datatype
export interface IProject {
    name: string
    description: string
    status: statusType
    userRole: userRoleType
    finishDate: Date
}
//object template
//Project object template uses IProject's datatypes
export class Project implements IProject {
    //To satisfy IProject
    name: string;
    description: string;
    status: statusType;
    userRole: userRoleType;
    finishDate!: Date;

    //class internals
    ui:HTMLDivElement;
    //default values
    cost:number = 0;
    progress:number = 0;
    id:string;

    //new Project() then the constructor will be run once,only run while creating a new instance
    constructor(data:IProject){
        // for(const key in data){
        //     this[key] = data[key];
        // }
        //this means the name in this class
        //pass the name in the data to the name in the class
        this.name = data.name;
        this.description = data.description;
        this.status = data.status;
        this.userRole = data.userRole;
        this.finishDate = data.finishDate;
        //get a uuid from uuidv4() everytime creating a project

        this.id = uuidv4();
        // call the methods
        this.setUI();
    }

    //set methods, since it was outside the constructor, it might invoke not only one time 
    //when constructor only called it once 
    setUI(){
        //if ui already defined mean constructor had called it once
        //then the function finish here
        if(this.ui) return;
        //everytime the user submit a form, create a card
        //since the project-card we have in the .html is in a div
        //!!ui is defined here
        this.ui = document.createElement("div");
        this.ui.className = "project-card"
        this.ui.innerHTML = 
        `<div class="card-header">
            <p style="background-color: #ca8134; padding:10px; border-radius: 8px; aspect-ratio: 1;">HC</p>
            <div>
                <h5>${this.name}</h5>
                <p>${this.description}</p>
            </div>
        </div>
        <div class="card-content">
            <div class="card-property">
                <p style="color: #969696">Status</p>
                <p>${this.status}</p>
            </div>
            <div class="card-property">
                <p style="color: #969696">Role</p>
                <p>${this.userRole}</p>
            </div>
            <div class="card-property">
                <p style="color: #969696">Cost</p>
                <p>$${this.cost}</p>
            </div>
            <div class="card-property">
                <p style="color: #969696">Estimated Progress</p>
                <p>${this.progress}%</p>
            </div>
        </div>`
        console.log("new ui");
    }
}