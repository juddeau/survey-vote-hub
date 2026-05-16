package com.example.surveyvotehub.controller;

import com.example.surveyvotehub.model.Poll;
import com.example.surveyvotehub.service.PollService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/polls")
@CrossOrigin(origins = "*")
public class PollController {
    private final PollService pollService;

    public PollController(PollService pollService) {
        this.pollService = pollService;
    }

    @GetMapping
    public List<Poll> getPolls() {
        return pollService.getAllPolls();
    }

    @PostMapping
    public Poll createPoll(@RequestBody CreatePollRequest request) {
        return pollService.createPoll(request.title(), request.options());
    }

    @PostMapping("/{pollId}/vote/{optionIndex}")
    public Poll vote(
            @PathVariable Long pollId,
            @PathVariable int optionIndex
    ) {
        return pollService.vote(pollId, optionIndex);
    }

    public record CreatePollRequest(String title, List<String> options) {
    }
}
