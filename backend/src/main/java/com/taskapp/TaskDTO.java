package com.taskapp;

public class TaskDTO {
    private int id;
    private String title;
    private String status;

    public TaskDTO(int id, String title, String status) {
        this.id = id;
        this.title = title;
        this.status = status;
    }

    @Override
    public String toString(){
        return "TaskDTO{id=" + id + ", title='" + title + "', status='" + status + "'}";
    }
}
