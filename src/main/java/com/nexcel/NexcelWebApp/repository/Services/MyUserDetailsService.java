package com.nexcel.NexcelWebApp.repository.Services;

/*

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.nexcel.NexcelWebApp.models.MyUserDetails;
import com.nexcel.NexcelWebApp.models.UserAccount;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class MyUserDetailsService implements UserDetailsService {

    private final JDBCUserRepository repo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        UserAccount user = repo.findByUser(username);

        return new MyUserDetails(
                user.getId(),
                user.getUsername(),
                user.getPassword()
                );
               
    }
}

*/