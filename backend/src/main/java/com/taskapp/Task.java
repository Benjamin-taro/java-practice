package com.taskapp;

import jakarta.validation.constraints.NotBlank;

public class Task {
    private int id;
    @NotBlank(message="Title is needed")
    private String title;
    private String status;

    public Task(int id, String title, String status) {
        this.id = id;
        this.title = title;
        this.status = status;
    }

    public int getId() {
        return id;
    }
    public String getTitle() {
        return title;
    }
    public String getStatus() {
        return status;
    }

    @Override
    public String toString() {
        return "Task{id=" + id + ", title='" + title + "', status='" + status + "'}";
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public void setTitle(String title){
        this.title = title;
    }
}
