package com.taskapp;

import java.util.ArrayList;
import java.util.List;

public class TaskManager {
    private List<Task> tasks = new ArrayList<>();

    public void addTask(Task task){
        tasks.add(task);
    }

    public List<Task> getAllTasks() {
        return tasks;
    }

    public Task findById(int id){
        for(Task t:tasks){
            if(t.getId() == id){
                return t;
            }
        }
        return null;
    }

    public void deleteById(int id){
        for(Task t:tasks){
            if(t.getId() == id){
                tasks.remove(t);
                break;
            }
        }
    }

    public List<Task> findByStatus(String status){
        return tasks.stream().filter(task -> task.getStatus().equals(status)).toList();
    }

    public TaskDTO toDTO(Task task){
        return new TaskDTO(task.getId(), task.getTitle(), task.getStatus());
    }


}
