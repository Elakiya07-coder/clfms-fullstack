package com.clfms.clfms.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.clfms.clfms.model.Item;
import com.clfms.clfms.repository.ItemRepository;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "http://localhost:5173")
public class ItemController {

    private final ItemRepository itemRepository;

    public ItemController(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    // Home, Browse, Matches, My Posts: all items, newest first
    @GetMapping
    public List<Item> getAll() {
        return itemRepository.findAllByOrderByIdDesc();
    }

    // Report page: save a new item
    @PostMapping
    public Item create(@RequestBody Item item) {
        item.setId(null);
        item.setReturned(false);
        return itemRepository.save(item);
    }

    // My Posts page: mark as returned
    @PutMapping("/{id}/return")
    public ResponseEntity<Item> markReturned(@PathVariable Long id) {
        return itemRepository.findById(id)
                .map(item -> {
                    item.setReturned(true);
                    return ResponseEntity.ok(itemRepository.save(item));
                })
                .orElse(ResponseEntity.notFound().build());
    }
}