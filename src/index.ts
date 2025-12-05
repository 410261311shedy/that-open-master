import { IProject,statusType,userRoleType} from "./classes/Project";
import {ProjectsManager} from "./classes/ProjectsManager";


const toggleModal = (id:string)=>{
    const modal = document.getElementById(id);
    //since we're using ts, it must check if the type is correct fst for the code to compile
    //in this case, we have to make sure the modal is a HTMLDialogElement type for us to use the showModal() methods
    if(modal && modal instanceof HTMLDialogElement){
        if(modal.open){
            modal.close();
        }else{
            modal.showModal();
        }
        
    }else{
        console.warn( id + "was not found");
    }
    
};

const projectsListUI = document.getElementById("project-list") as HTMLElement;
//make an instance of ProjectsManager
const projectManager = new ProjectsManager(projectsListUI);

const backToProject = document.getElementById("project-btn");
const projectsPage = document.getElementById("projects-page");
const projectDetail = document.getElementById("projects-details")
if(backToProject&&projectsPage&&projectDetail){}
    backToProject!.addEventListener("click",()=>{
        projectsPage!.style.display = "flex";
        projectDetail!.style.display = "none";
    });


const newProjectBtn = document.getElementById("new-project-btn");
if(newProjectBtn){
    //useing arrow function because if only use showModal("new-project-modal")
    //it'll execute itself, not by addEventListener
    newProjectBtn.addEventListener("click",()=>{toggleModal("new-project-modal")});
}else{
    console.warn("New projects button was not found");
}

const projectform = document.getElementById("new-project-form");
if(projectform && projectform instanceof HTMLFormElement){

//=============================================
//A. For handling button type submit
//the e argument takes the form of an object,which has it's own properties and methods
    projectform.addEventListener("submit",(e) =>{
        //all the events' default is to reload the page
        e.preventDefault();
        const formData = new FormData(projectform);
        // console.log(formData);這裡只會輸出 FormData 物件，內容不可直接閱讀

        //將內容依照裡面有的key變成Object
        const projectData = Object.fromEntries(formData.entries());
        //定義 projectData 內部的properties的type
        const newProjectData: IProject = {
            name: projectData.name as string,
            description: projectData.description as string,
            status: projectData.status as statusType,
            userRole: projectData.userRole as userRoleType,
            finishDate: new Date(projectData.finishDate as string)
        };
        try{
            //tell projectManager to create project
            const project = projectManager.newProject(newProjectData);
            //clean up the form
            projectform.reset();
            toggleModal("new-project-modal");
        }catch(err){
            window.alert(err);
        }
    });
//===============================================
//B. For handling button type button
    projectform.addEventListener("click",(e) =>{
        const getButton = e.target as HTMLElement;
        if(getButton.matches("#btn1")){
            e.preventDefault();
            projectform.reset();
            toggleModal("new-project-modal");
        }
        
    });
    
}else{
    console.log("The project form was not found. Check the ID!");
}

const exportProjectsBtn= document.getElementById("export-projects-btn");
if (exportProjectsBtn) {
    exportProjectsBtn.addEventListener("click", () => {
        projectManager.exportToJSON()
    })
}
const importProjectsBtn = document.getElementById("import-projects-btn");
if(importProjectsBtn){
    importProjectsBtn.addEventListener("click", () => {
        projectManager.importFromJSON();
    })
}