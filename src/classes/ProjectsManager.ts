//index.ts ->ProjectManager.ts->Project.ts
import { text } from "stream/consumers";
import { IProject, Project } from "./Project";
//store all projects created in 1 place
//display the project UI in the list

//keeping refs to all created projects,delete, export ,import
export class ProjectsManager {
    //Project[] an array of type Project instances
    list:Project[] = [];
    //define a HTML container for all the project cards
    ui: HTMLElement;

    constructor(container: HTMLElement){
        this.ui = container;
//============================================
// Create a default project card while page loading
        const defaultProject: IProject = {
            name: "Default Project",
            description: "This is a default project",
            status: "active",
            userRole: "architect",
            finishDate: new Date()
        }
        this.newProject(defaultProject);
    }

    newProject(data:IProject) {
        const projectNames = this.list.map((project)=>project.name);
        const nameInUse = projectNames.includes(data.name);
        if(nameInUse){
            throw new Error(`A project with the name "${data.name}" already exists`);
        }
        const project = new Project(data);
        //use eventlistener when the project was created
        //page changing bt changing its display status
        project.ui.addEventListener("click",()=>{
            const projectsPage = document.getElementById("projects-page");
            const projectDetail = document.getElementById("projects-details")
            if(!projectsPage || !projectDetail) return;
            projectsPage.style.display = "none";
            projectDetail.style.display = "flex";
            this.setDetailsPage(project);
        })
        //insert a DOM element inside another
        this.ui.append(project.ui);
        this.list.push(project);
        return project;
    }

    getProject(id:string){
        //find method返回第一個找到的並回傳
        const project = this.list.find((project)=>project.id === id);
        //when matches, means true, then the iteration will end
        return project;
    }

    setDetailsPage(project: Project){
        const detailsPage = document.getElementById("projects-details");
        if(!detailsPage) return;
        //find parent first, them use queryselecter
        const name = detailsPage.querySelector("[data-project-info='name']")
        if(name) name.textContent = project.name;
        
        const description = detailsPage.querySelector("[data-project-description='description']")
        if(description) description.textContent = project.description;

        const name2 = detailsPage.querySelector("[data-project-info2='name']")
        if(name2) name2.textContent = project.name;
        
        const description2 = detailsPage.querySelector("[data-project-description2='description']")
        if(description2) description2.textContent = project.description;

        const status = detailsPage.querySelector("[data-project-status='status']")
        if(status) status.textContent = project.status;

        const cost = detailsPage.querySelector("[data-project-cost='cost']")
        if(cost) cost.textContent = project.cost.toString();

        const userRole = detailsPage.querySelector("[data-project-userRole='userRole']");
        if(userRole) userRole.textContent = project.userRole;

        const finishDate = detailsPage.querySelector("[data-project-finishDate='finishDate']")
        if(finishDate) finishDate.textContent = project.finishDate.toLocaleDateString();
    }
    getProjectByName(name:string){
        const project = this.list.find((project)=>project.name === name);
        return project;
    }

    deleteProject(id:string){
        const project = this.getProject(id);
        if(!project)  return;
        project.ui.remove();
        //it creates a new list and 不動到原本的list
        //filter method 找到所有符合的並回傳新創建的 Project[] array
        const remaining = this.list.filter((project)=>project.id !== id)
        //將刪除以外剩下的存到list中
        this.list = remaining;
    }
    getAllCost():number{
        const sumCost = this.list.reduce((accumulator,project)=>{
            return accumulator + project.cost;
        },0)
        return sumCost;
    }
    exportToJSON(fileName:string="projects"){
        //JSON.stringify convert anything we said in its input to a JSON string
        const json = JSON.stringify(this.list, null,2);
        //create a new blob object
        //hold the array of things we want in [json]
        // {type:'application/json'} configuration object where we are telling
        //the type of data ro be downloaded is a JSON
        const blob = new Blob([json],{type:'application/json'});
        //URL.createObjectURL() create a temporal URL to a download source
        const url = URL.createObjectURL(blob);
        //add an "a" tag ghost element ,so we can use it
        //programmatically click on it and download the data
        const a = document.createElement('a');
        //set the downloading url to a.href
        a.href =url;
        //set thge name of the file to be downloaded
        a.download =fileName;
        //a tag ceing clicked programmatically
        a.click();
        //cleanning up everything after used
        URL.revokeObjectURL(url);
    }

    importFromJSON(){
    //create an input element 
    const input = document.createElement('input');
    //accept JSON files
    input.type = 'file';//<input type="file"> 檔案選擇器類型
    //let browser render a 選擇檔案 按鈕
    input.accept = 'application/json';//and it only accept an json file
    //gets the content from the file,
    const reader = new FileReader();

    reader.addEventListener("load", () => {
        //get the result from the reader
        const json = reader.result;
        if (!json) { return }
        //                   use the global json obj to parse the content
        //                                     take it as a string
        //converting a JSON text back to JS obj
        //       defininf type as IProject[]
        const projects: IProject[] = JSON.parse(json as string);
        //for all function
        //for all project in projects array
        for (const project of projects) {
            try {
            this.newProject(project);
            } catch (error) {
            
            }
        }
        })
        //when user upload a file thru the upload btn
        input.addEventListener('change', () => {
        //the content of the file
        const filesList = input.files;
        //check if the files properties actually containing something
        if (!filesList) { return }
        //yes it contain things
        //get's the first element in the filesList    
        reader.readAsText(filesList[0]);
        //readAsText invoke the reader object will start 
        //to get the file content
        //when finishing getting content, it invokes "load" event!
        })
        //call the ghost input function, 
        //user will only see the pretty btn we create,
        //not the ugly default input.
        input.click();
    }
}
