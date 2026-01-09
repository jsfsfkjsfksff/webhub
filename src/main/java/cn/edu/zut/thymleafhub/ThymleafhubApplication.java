package cn.edu.zut.thymleafhub;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("cn.edu.zut.thymleafhub.mapper")
public class ThymleafhubApplication {

    public static void main(String[] args) {
        SpringApplication.run(ThymleafhubApplication.class, args);
    }

}
