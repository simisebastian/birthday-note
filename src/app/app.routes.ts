import { Routes } from '@angular/router';

import { FootballGameComponent } from './components/football-game/football-game.component';
import { MemoryChallengeComponent } from './components/memory-challenge/memory-challenge.component';
import { PhotoUploadComponent } from './components/photo-upload/photo-upload.component';
import { CelebrationComponent } from './components/celebration/celebration.component';
import { GiftComponent } from './components/gift/gift.component';
import { MessageComponent } from './components/message/message.component';
import { FinalComponent } from './components/final/final.component';
import { WelcomeComponent } from './components/welcome/welcome.component';

export const routes: Routes = [
  { path: 'welcome', component: WelcomeComponent, title: 'A Little Surprise' },
  { path: 'football', component: FootballGameComponent, title: 'Birthday penalty challenge' },
  { path: 'memory', component: MemoryChallengeComponent, title: 'The Memory Cup' },
  { path: 'memory-challenge', component: MemoryChallengeComponent, title: 'The Memory Cup' },
  { path: 'photo', component: PhotoUploadComponent, title: 'Our favorite memory' },
  { path: 'celebration', component: CelebrationComponent, title: 'A little celebration' },
  { path: 'gift', component: GiftComponent, title: 'Open your gift' },
  { path: 'message', component: MessageComponent, title: 'A note for you' },
  { path: 'final', component: FinalComponent, title: 'With love' },
  { path: '', pathMatch: 'full', redirectTo: 'welcome' },
  { path: '**', redirectTo: 'welcome' },
];
