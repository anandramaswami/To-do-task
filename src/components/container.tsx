import { Plus, X } from "lucide-react"
import { useState } from "react"

type TasksType = {
    task: string,
    isCompleted: boolean,
}

function Container({ }) {

    const [tasks, setTasks] = useState<TasksType[]>([])
    const [input, setInput] = useState<string>("")

    const handleAdd = () => {
        setTasks(
            [
                ...tasks, { task: input, isCompleted: false }
            ]
        )
        setInput("")
    }

    const handleRemove = (removeIndex : number) => {
        const updateTasks = tasks.filter((_item,index) => index !== removeIndex)
        console.log(updateTasks);
        setTasks(updateTasks)
    }

    const handleTaskCompleted = (index : number, e : React.ChangeEvent<HTMLInputElement>) => {
        setTasks((prev) => prev.map((t,i) => i===index ? {task : t.task, isCompleted:e.target.checked} : t))
    }

    return (
        <div className="border border-gray-500 rounded-xl p-10 w-[95%] md:w-[75%] lg:w-[50%]">
            <h2 className="text-2xl font-semibold text-center">Your To-Do</h2>
            <div className="mt-4 flex bg-gray-100 rounded-xl p-3 border border-gray-300">
                <input type="text" placeholder="Enter your task" value={input} onChange={(e) => setInput(e.target.value)} className="w-full focus:outline-0" />
                <button onClick={handleAdd} className="bg-gray-900 p-2 rounded-lg text-white font-bold text-2xl">
                    <Plus/>
                </button>
            </div>

            <div className="space-y-3 mt-7">
                {
                    tasks.map((item, index) => (
                        <div key={index+"todo-items"} className="flex justify-between items-center bg-gray-100 rounded-xl p-2 border border-gray-300">
                            <div className="flex items-center gap-3">
                                <input type="checkbox" checked={item.isCompleted} onChange={(e)=>handleTaskCompleted(index,e)}/>
                                {
                                    item.isCompleted ? (
                                        <p className="text-red-700">{item.task}</p>
                                    ) : (
                                        <p>{item.task}</p>
                                    )
                                }
                                
                            </div>
                            <button onClick={()=>handleRemove(index)}>
                                <X/>
                            </button>
                        </div>
                    ))
                }
            </div>
        </div>


    )
}

export default Container