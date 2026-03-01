package com.taskapp.service;

import com.taskapp.Task;
import com.taskapp.exception.TaskNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TaskService {
    private List<Task> tasks = new ArrayList<>(List.of(
            new Task(1, "Spring Bootを学ぶ", "TODO"),
            new Task(2, "Angularを学ぶ", "IN_PROGRESS"),
            new Task(3, "Pythonを学ぶ", "DONE")
    )
    );

    public List<Task> getAllTasks(){
        return tasks;
    }

    public Task createTask(Task task){
        Task newTask = new Task(tasks.size()+1, task.getTitle(), task.getStatus());
        tasks.add(newTask);
        return newTask;
    }

    public Task getTaskById(int id){
        return tasks.stream().filter(task -> task.getId() == id).findFirst().orElseThrow(() -> new TaskNotFoundException(id));
    }

    public Task updateTask(int id, Task task){
        Task existing = getTaskById(id);
        existing.setTitle(task.getTitle());
        existing.setStatus(task.getStatus());
        return existing;
    }

    public void deleteTask(int id){
        tasks.removeIf(task -> task.getId() == id);
    }

}
