package com.example.thuongmaidientu.entity;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Document(collection = "sub_categories")
@Data
public class SubCategory {
    @Id
    private String id;

    private String name;
    private String categoryId;
    private Boolean active;
}