package com.taskapp;

public class Main{
    public static void main(String[] args){
        Task task1 = new Task(1, "Spring Bootを学ぶ", "TODO");
        Task task2 = new Task(2, "Angularを学ぶ", "IN_PROGRESS");
        Task task3 = new Task(3, "Pythonを学ぶ", "DONE");

        TaskManager manager = new TaskManager();
        manager.addTask(task1);
        manager.addTask(task2);
        manager.addTask(task3);
//        System.out.println("--- ALL TASKS ---");
//        for(Task t:manager.getAllTasks()){
//            System.out.println(t);
//        }
//        System.out.println("--- id==2 TASK ---");
//        System.out.println(manager.findById(2));

//        manager.deleteById(1);
//        System.out.println("--- ALL TASKS after deleting id=1 ---");
//        for(Task t:manager.getAllTasks()){
//            System.out.println(t);
//        }
        System.out.println("--- TODO tasks ---");
        System.out.println(manager.findByStatus("TODO"));
        System.out.println("--- Converting id=1 to DTO");
        System.out.println(manager.toDTO(manager.findById(1)));

    }
}