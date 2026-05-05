
import { TestBed } from '@angular/core/testing';
import { HeroServiceForLab } from './hero.lab.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { IHero } from '../../models/ihero';

describe('hero service (for lab) http testing:', () => {
  let service: HeroServiceForLab;
  let httpMock: HttpTestingController;

  const mockHero: IHero = { id: 1, name: 'Superman', strength: 100 };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [HeroServiceForLab, provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(HeroServiceForLab);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should make a GET request to fetch hero by id and emit the returned hero', () => {
    service.getHero(1).subscribe((hero) => {
      expect(hero).toEqual(mockHero);
    });

    const req = httpMock.expectOne('http://localhost:3000/heroes/1');

    expect(req.request.method).toBe('GET');

    req.flush(mockHero);
  });

  it('should make a PUT request to update a hero and emit the updated hero', () => {
    service.updateHero(mockHero).subscribe((hero) => {
      expect(hero).toEqual(mockHero);
    });

    const req = httpMock.expectOne('http://localhost:3000/heroes/1');

    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(mockHero);

    req.flush(mockHero);
  });
});
