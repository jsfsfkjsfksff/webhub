package cn.edu.zut.thymleafhub.service.impl;

import cn.edu.zut.thymleafhub.entity.Comment;
import cn.edu.zut.thymleafhub.mapper.CommentMapper;
import cn.edu.zut.thymleafhub.service.ICommentService;
import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import org.springframework.stereotype.Service;

/**
 * <p>
 *  服务实现类
 * </p>
 *
 * @author WenruiLi
 * @since 2025-12-19
 */
@Service
public class CommentServiceImpl extends ServiceImpl<CommentMapper, Comment> implements ICommentService {

}
