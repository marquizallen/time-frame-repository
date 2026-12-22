package com.nexcel.NexcelWebApp.repository;

import java.util.Optional;
import com.nexcel.NexcelWebApp.models.UserAccount;

public interface UserRepository {
//	Iterable<UserAccount>findAll();
	UserAccount findByUser(String username);
	UserAccount save(UserAccount user);

}
