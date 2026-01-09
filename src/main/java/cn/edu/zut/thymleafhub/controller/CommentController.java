package cn.edu.zut.thymleafhub.controller;

import cn.edu.zut.thymleafhub.entity.Comment;
import cn.edu.zut.thymleafhub.service.impl.CommentServiceImpl;
import cn.edu.zut.thymleafhub.service.impl.CoverService;
import com.baomidou.mybatisplus.extension.plugins.pagination.Page;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.stereotype.Controller;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
     * <p>
     * 前端控制器
     * </p>
     *
     * @author WenruiLi
     * @since 2025-12-19
     */
    @Controller
    public class CommentController {
        CommentServiceImpl commentService;
        CoverService coverService;

        public CommentController(CommentServiceImpl commentService,CoverService coverService) {
            this.commentService = commentService;
            this.coverService = coverService;
        }

        @RequestMapping
        public String init() {
            return "redirect:/api/messages";
        }

        @PostMapping("/api/insert")
        @ResponseBody
        public Map<String, Object> insert(@RequestBody Comment comment) {
            commentService.save(comment);
            //json返回
            Map<String, Object> result = new HashMap<>();
            result.put("code", 200);
            result.put("msg", "success");
            result.put("data", comment);
            return result;
        }

        @GetMapping("/api/messages/list")
        @ResponseBody
        public Map<String, Object> list(@RequestParam(defaultValue = "1") long page,
                                        @RequestParam(defaultValue = "20") long size) {
            Page<Comment> p = new Page<>(page, size);
            Map<String, Object> result = new HashMap<>();
            result.put("code", 200);
            result.put("msg", "success");
            result.put("data", commentService.page(p));
            return result;
        }

        @GetMapping("/api/messages")
        public String select(Model model) {
            List<Comment> list = commentService.list();
            list.forEach(s -> {
                if ("".equals(s.getNickname())) {
                    s.setNickname("匿名用户");
                }
            });
            model.addAttribute("messages", list);
            model.addAttribute("num", coverService.getCover());
            model.addAttribute("url",coverService.getAvatar());
            return "index";
        }
}
