package com.api.login;

import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@CrossOrigin(origins = "*") // Permite conexiones desde cualquier origen
@RestController
@RequestMapping("/api")
public class ApiController {

    // Lista de usuarios en memoria
    private List<User> usuarios = new ArrayList<>();

    // LOGIN
    @PostMapping("/login")
    public String login(@RequestParam String usuario, @RequestParam String contrasena) {
        // Si no hay usuarios registrados, creamos uno por defecto
        if (usuarios.isEmpty()) {
            usuarios.add(new User("admin", "1234"));
        }

        for(User u : usuarios){
            if(u.getUsuario().equals(usuario) && u.getContrasena().equals(contrasena)){
                return "✅ Autenticación satisfactoria";
            }
        }
        return "❌ Error en la autenticación";
    }

// REGISTRO
@PostMapping("/register")
public String register(@RequestParam String usuario, @RequestParam String contrasena) {
    // Validar si el usuario ya existe
    for(User u : usuarios){
        if(u.getUsuario().equals(usuario)){
            return "❌ Usuario ya registrado";
        }
    }
    // Agregar nuevo usuario
    usuarios.add(new User(usuario, contrasena));
    return "✅ Usuario " + usuario + " registrado correctamente";
}
}