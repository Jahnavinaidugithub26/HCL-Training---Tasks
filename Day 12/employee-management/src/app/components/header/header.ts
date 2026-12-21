import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({

    selector: 'app-header',

    imports: [CommonModule, RouterLink],

    templateUrl: './header.html',

    styleUrl: './header.css'

})

export class Header {

    constructor(public authService: AuthService) {}

}
