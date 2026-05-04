import { useEffect, useRef, use, useState } from "react";
import "./TaskList.css";
import TasksContext from "../../contexts/TasksContext";
import TaskItem from "../TaskItem/TaskItem";
import ViewportContext from "../../contexts/ViewportContext";

// Mirror the breakpoints in TaskList.css so the JS-decided "should we triple"
// matches the CSS-decided "how many are visible at once".
const getVisibleCount = (width) => {
    if (width < 572) return 2;
    if (width <= 1250) return 4;
    return 6;
};

const TaskList = () => {
    const carouselRef = useRef(null);
    const { promises } = use(TasksContext.Context);
    const viewport = use(ViewportContext.Context);
    const tasks = use(promises.tasksPromise);
    const [statusFilter, setStatusFilter] = useState("");

    const visibleCount = getVisibleCount(viewport.width);
    const shouldTriple = tasks.length > visibleCount;
    const items = shouldTriple ? [...tasks, ...tasks, ...tasks] : tasks;

    useEffect(() => {
        const carousel = carouselRef.current;
        if (!carousel) return;
        if (!shouldTriple) {
            // No infinite carousel — just reset scroll to start.
            carousel.scrollLeft = 0;
            return;
        }
        // We are displaying 3x the existing tasks
        // 1x for left offset, 1x for middle, 1x for right offset.
        // Start in the middle so user can scroll either direction.
        carousel.scrollLeft = carousel.scrollWidth / 3;

        const handleScrollEnd = () => {
            const copyWidth = carousel.scrollWidth / 3;
            if (carousel.scrollLeft >= copyWidth * 2) carousel.scrollLeft -= copyWidth;
            else if (carousel.scrollLeft < copyWidth) carousel.scrollLeft += copyWidth;
        };
        carousel.addEventListener("scrollend", handleScrollEnd);
        return () => carousel.removeEventListener("scrollend", handleScrollEnd);
    }, [shouldTriple, tasks.length]);

    const getStep = () => {
        const item = carouselRef.current?.querySelector(".carousel-item");
        const group = carouselRef.current?.querySelector(".group");
        if (!item || !group) return 0;
        const gap = parseFloat(getComputedStyle(group).gap) || 0;
        return item.getBoundingClientRect().width + gap;
    };

    const handleNextScroll = () => {
        carouselRef.current?.scrollBy({ left: getStep(), behavior: "smooth" });
    };

    const handlePrevScroll = () => {
        carouselRef.current?.scrollBy({ left: -getStep(), behavior: "smooth" });
    };

    return (
        <div>
            <div ref={carouselRef} className="carousel">
                {tasks.length ?
                    <div className="group">
                        {items.filter((task) => {
                            if(statusFilter === "completed") {
                                return task.completed;
                            } else if (statusFilter === "notCompleted") {
                                return !task.completed;
                            }
                            return task;
                        }).map((task, i) => (
                            <TaskItem
                                task={task}
                                key={shouldTriple ? `${task.id}-${i}` : task.id}
                                className="carousel-item"
                            />
                        ))}
                    </div>
                :
                    <p className="text-faded">No tasks created yet.</p>
                }
            </div>
            <div className="filter-buttons">
                <label>
                    <span>Completed tasks</span>
                    <input 
                        checked={statusFilter === "completed"} 
                        type="radio" 
                        onClick={() => setStatusFilter("completed")} 
                    />
                </label>
                <label>
                    <span>Incomplete tasks</span>
                    <input 
                        checked={statusFilter === "notCompleted"} 
                        type="radio" 
                        onClick={() => setStatusFilter("notCompleted")} 
                    />
                </label>
                <button onClick={() => setStatusFilter("")}>Clear Filter</button>
            </div>
            
            {shouldTriple && (
                <div className="control-buttons">
                    <button onClick={handlePrevScroll}>Previous Task</button>
                    <button onClick={handleNextScroll}>Next Task</button>
                </div>
            )}
        </div>
    )
}

export default TaskList