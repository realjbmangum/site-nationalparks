import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getEventOccurrenceDate,
  getUpcomingEvents,
  normalizeNPSEvent,
  type NPSEventRaw,
} from '../src/lib/nps-api.ts';

const recurringYosemite: NPSEventRaw = {
  id: 'A830D842-CD55-93A2-C8F37737529AECFA',
  title: 'Historic Ahwahnee Hotel Tour (Yosemite Valley)',
  sitecode: 'yose',
  date: '2026-12-23',
  datestart: '2024-09-25',
  dateend: '2027-12-31',
  dates: ['2026-12-23', '2026-12-24', '2026-12-25'],
  times: [{ timestart: '02:00 PM', timeend: '03:00 PM' }],
  types: ['Guided Tour'],
  location: 'The Ahwahnee',
  regresurl: '',
};

describe('NPS event parsing', () => {
  it('normalizes lowercase NPS fields and times', () => {
    const event = normalizeNPSEvent(recurringYosemite);
    assert.equal(event.dateStart, '2024-09-25');
    assert.equal(event.dateEnd, '2027-12-31');
    assert.equal(event.parkCode, 'yose');
    assert.equal(event.times[0]?.timeStart, '02:00 PM');
  });

  it('uses the dates array so recurring events with an old datestart still appear', () => {
    const today = new Date(2026, 11, 23);
    assert.equal(getEventOccurrenceDate(recurringYosemite, today), '2026-12-23');

    const upcoming = getUpcomingEvents([recurringYosemite], 5, today);
    assert.equal(upcoming.length, 1);
    assert.equal(upcoming[0]?.dateStart, '2026-12-23');
    assert.equal(upcoming[0]?.title, recurringYosemite.title);
  });

  it('drops events whose dates are all in the past', () => {
    const past: NPSEventRaw = {
      title: 'Past program',
      datestart: '2024-01-01',
      dateend: '2024-01-02',
      dates: ['2024-01-01', '2024-01-02'],
    };
    const today = new Date(2026, 11, 23);
    assert.equal(getEventOccurrenceDate(past, today), null);
    assert.equal(getUpcomingEvents([past], 5, today).length, 0);
  });
});
