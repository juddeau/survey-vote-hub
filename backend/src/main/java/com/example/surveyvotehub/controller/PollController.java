package com.example.surveyvotehub.controller;

import com.example.surveyvotehub.model.Poll;
import com.example.surveyvotehub.service.PollService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping(value = "/api/polls", produces = "application/json;charset=UTF-8")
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
        return pollService.createPoll(request.title(), request.questions());
    }

    @PostMapping("/{pollId}/submit")
    public Poll submitAnswers(
            @PathVariable Long pollId,
            @RequestBody SubmitAnswersRequest request
    ) {
        return pollService.submitAnswers(pollId, request.answers());
    }

    public record CreatePollRequest(
            String title,
            List<Poll.QuestionRequest> questions
    ) {
    }

    public record SubmitAnswersRequest(List<Integer> answers) {
    }
}
