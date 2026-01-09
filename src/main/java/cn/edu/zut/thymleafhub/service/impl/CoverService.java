package cn.edu.zut.thymleafhub.service.impl;


import cn.edu.zut.thymleafhub.service.ICoverService;
import org.springframework.stereotype.Component;

import java.util.Random;
@Component
public class CoverService implements ICoverService {
    @Override
    public int getCover() {
        Random random = new Random();
        return random.nextInt(1,8);
    }

    @Override
    public String getAvatar() {
        Random random = new Random();
        int num =  random.nextInt(1,8);
        return "/cover"+num+".jpg";
    }
}
