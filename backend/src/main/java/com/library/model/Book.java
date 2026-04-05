package com.library.model;

public class Book {
    private String id;
    private String title;
    private String author;
    private String publisher;
    private String category;
    private double price;
    private int qtyTotal;
    private int qtyAvailable;
    private String metadata;

    public Book() {}

    public Book(String id, String title, String author, String publisher, String category, double price, int qtyTotal, int qtyAvailable, String metadata) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.publisher = publisher;
        this.category = category;
        this.price = price;
        this.qtyTotal = qtyTotal;
        this.qtyAvailable = qtyAvailable;
        this.metadata = metadata;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getAuthor() { return author; }
    public void setAuthor(String author) { this.author = author; }
    
    public String getPublisher() { return publisher; }
    public void setPublisher(String publisher) { this.publisher = publisher; }
    
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    
    public double getPrice() { return price; }
    public void setPrice(double price) { this.price = price; }
    
    public int getQtyTotal() { return qtyTotal; }
    public void setQtyTotal(int qtyTotal) { this.qtyTotal = qtyTotal; }

    public int getQtyAvailable() { return qtyAvailable; }
    public void setQtyAvailable(int qtyAvailable) { this.qtyAvailable = qtyAvailable; }
    
    public String getMetadata() { return metadata; }
    public void setMetadata(String metadata) { this.metadata = metadata; }
}
