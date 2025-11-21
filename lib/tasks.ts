import { promises as fs } from "fs";
import path from "path";


const DATA_FILE= path.join(process.cwd(),"data","tasks.json");

export async function readTasks(){
    try{
        const raw = await fs.readFile(DATA_FILE,"utf-8")
        return JSON.parse(raw)
    }catch (e){
        return [];
    }
}

export async function writeTasks(tasks:any[]){

    await fs.mkdir(path.dirname(DATA_FILE),{recursive:true})
    await fs.writeFile(DATA_FILE,JSON.stringify(tasks,null,2),"utf-8")
}

export async function getTaskById(id:string) {
    const tasks = await readTasks();
    return tasks.find((t:any)=>t.id===id)?? null;
}

export async function addTask(task:any) {
    const tasks = await readTasks();
    tasks.unshift(task);
    await writeTasks(tasks);
    return task
}