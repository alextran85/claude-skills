#!/usr/bin/env python3
"""Build a room availability workbook (Overview, Timeline, Bookings) from 25Live data.

Usage: python3 build_room_sheet.py rooms.json out.xlsx

rooms.json keys: date_label, pulled, event_name, event_start (HH:MM),
event_end (HH:MM), hours, rooms (output of fetch_rooms.js).
Optional: title (defaults to "ESJ Room Availability").
See examples/rooms.example.json. Needs openpyxl (pip install openpyxl).
"""
import json, sys
from datetime import time, datetime
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.formatting.rule import CellIsRule
from openpyxl.utils import get_column_letter as L
D=json.load(open(sys.argv[1])); OUT=sys.argv[2]
def t(s): h,m=map(int,s.split(':')); return time(h,m)
ES,EE=t(D["event_start"]),t(D["event_end"])
FN="Helvetica"; INK="1D1D1F"; GRAY="6E6E73"; LINE="D2D2D7"; BLUE="0071E3"
GREEN="34C759"; GREEN_BG="E8F8EC"; GREEN_TX="1E7B34"; RED="FF3B30"; FREE="BDEBC8"; YEL="FFCC00"
f=lambda s=12,b=False,c=INK,i=False: Font(name=FN,size=s,bold=b,color=c,italic=i)
fill=lambda c: PatternFill("solid",fgColor=c)
hair=Side(style="thin",color=LINE); wht=Side(style="medium",color="FFFFFF")
mid=Alignment(horizontal="center",vertical="center",wrap_text=True)
left=Alignment(horizontal="left",vertical="center",indent=1,wrap_text=True)
fmt12=lambda x: x.strftime("%-I:%M %p")
wb=Workbook(); ov=wb.active; ov.title="Overview"; tl=wb.create_sheet("Timeline"); bk=wb.create_sheet("Bookings")
for ws in (ov,tl,bk): ws.sheet_view.showGridLines=False; ws.column_dimensions["A"].width=3
# Bookings
bk["B2"]="Bookings"; bk["B2"].font=f(20,True); bk.row_dimensions[2].height=30
bk["B3"]=f"Every reservation on {D['date_label']}. The Overview and Timeline tabs read from this list."; bk["B3"].font=f(11,c=GRAY)
for i,h in enumerate(["Room","Start","End","Class / Event"]):
    c=bk.cell(5,2+i,h); c.font=f(11,True,GRAY); c.alignment=left if i in(0,3) else mid; c.border=Border(bottom=hair)
r=6
for rm in D["rooms"]:
    for s,e,n in rm["bookings"]:
        for i,v in enumerate([rm["name"],t(s),t(e),n]):
            c=bk.cell(r,2+i,v); c.font=f(12,i==0); c.alignment=left if i in(0,3) else mid; c.border=Border(bottom=hair)
            if i in(1,2): c.number_format="h:mm AM/PM"
        bk.row_dimensions[r].height=26; r+=1
last=max(r-1,6)
bk.cell(r+1,2,f"Source: UMD 25Live, pulled {D['pulled']}. Rooms open {D.get('hours','7:00 AM – 10:00 PM')}.").font=f(10,c=GRAY,i=True)
for col,w in zip("BCDE",[14,13,13,46]): bk.column_dimensions[col].width=w
RNG=lambda col: f"Bookings!${col}$6:${col}${last}"
n=len(D["rooms"]); end=8+n
# Overview
for col,w in zip("BCDEFG",[16,12,18,16,20,20]): ov.column_dimensions[col].width=w
ov["B2"]=D.get("title","ESJ Room Availability"); ov["B2"].font=f(24,True); ov.row_dimensions[2].height=38
ov["B3"]=f"{D['date_label']}  ·  {D['event_name']}, {fmt12(ES)} – {fmt12(EE)}"; ov["B3"].font=f(13,c=GRAY)
ov.merge_cells("B5:G5"); c=ov["B5"]
c.value=f'=COUNTIF(F9:F{end},"Available")&" of {n} rooms are free during the event window."'
c.font=f(14,True,GREEN_TX); c.fill=fill(GREEN_BG); c.alignment=Alignment(horizontal="left",vertical="center",indent=1); ov.row_dimensions[5].height=40
for i,h in enumerate(["Room","Seats","Last class ends","Free from",f"{fmt12(ES)} – {fmt12(EE)}","Live schedule"]):
    c=ov.cell(8,2+i,h); c.font=f(11,True,GRAY); c.alignment=left if i==0 else mid; c.border=Border(bottom=hair)
ov.row_dimensions[8].height=30
for k,rm in enumerate(D["rooms"]):
    R=9+k; ov.row_dimensions[R].height=34
    url=f"https://25live.collegenet.com/pro/umd#!/home/location/{rm['id']}/availability/daily"
    es=f"TIME({ES.hour},{ES.minute},0)"; ee=f"TIME({EE.hour},{EE.minute},0)"
    vals=[(rm["name"],f(13,True),left,None),(rm["cap"],f(12),mid,"#,##0"),
      (f'=IFERROR(1/(1/_xlfn.MAXIFS({RNG("D")},{RNG("B")},B{R})),"No bookings")',f(12),mid,"h:mm AM/PM"),
      (f'=IF(ISNUMBER(D{R}),D{R},"All day")',f(12,True),mid,"h:mm AM/PM"),
      (f'=IF(COUNTIFS({RNG("B")},B{R},{RNG("C")},"<"&{ee},{RNG("D")},">"&{es})=0,"Available","Booked")',f(12,True),mid,None),
      ("Open in 25Live ↗",f(12,c=BLUE),mid,None)]
    for i,(v,ft,al,nf) in enumerate(vals):
        c=ov.cell(R,2+i,v); c.font=ft; c.alignment=al; c.border=Border(bottom=hair)
        if nf: c.number_format=nf
    ov.cell(R,7).hyperlink=url
ov.conditional_formatting.add(f"F9:F{end}",CellIsRule(operator="equal",formula=['"Available"'],fill=fill(GREEN_BG),font=Font(name=FN,bold=True,color=GREEN_TX)))
ov.conditional_formatting.add(f"F9:F{end}",CellIsRule(operator="equal",formula=['"Booked"'],fill=fill("FDECEA"),font=Font(name=FN,bold=True,color="C4281C")))
ov.cell(end+2,2,"Timeline tab: color-coded view in half-hour blocks.  Bookings tab: source data.").font=f(11,c=GRAY)
ov.cell(end+3,2,"Re-check the 25Live link before booking. Pending requests may not be shown.").font=f(10,c=GRAY,i=True)
# Timeline
tl.column_dimensions["B"].width=16
tl["B2"]="Timeline"; tl["B2"].font=f(20,True); tl.row_dimensions[2].height=30
tl["B3"]=f"{D['date_label']}  ·  each block = 30 minutes  ·  event window highlighted"; tl["B3"].font=f(11,c=GRAY)
slots=[(h,m) for h in range(7,22) for m in (0,30)]; C0=3
ev=[j for j,(h,m) in enumerate(slots) if ES<=time(h,m)<EE]
for j,(h,m) in enumerate(slots):
    col=C0+j; tl.column_dimensions[L(col)].width=4.2
    tl.cell(7,col,time(h,m)).number_format=";;;"
    if m==0:
        tl.merge_cells(start_row=5,start_column=col,end_row=5,end_column=col+1)
        c=tl.cell(5,col,f"{(h-1)%12+1} {'AM' if h<12 else 'PM'}"); c.font=f(10,True,GRAY); c.alignment=mid
    if j in ev: tl.cell(5,col).fill=fill(YEL); tl.cell(6,col).fill=fill(YEL)
tl.row_dimensions[5].height=24; tl.row_dimensions[6].height=4; tl.row_dimensions[7].height=4
lc=L(C0+len(slots)-1); tend=7+n
for k,rm in enumerate(D["rooms"]):
    R=8+k; tl.row_dimensions[R].height=30
    c=tl.cell(R,2,rm["name"]); c.font=f(12,True); c.alignment=left
    for j in range(len(slots)):
        col=L(C0+j)
        c=tl.cell(R,C0+j,f'=IF(COUNTIFS({RNG("B")},$B{R},{RNG("C")},"<"&({col}$7+TIME(0,30,0)),{RNG("D")},">"&{col}$7)>0,1,0)')
        c.number_format=";;;"; c.border=Border(top=wht,bottom=wht,left=Side(style="thin",color="FFFFFF"),right=Side(style="thin",color="FFFFFF"))
if ev: tl.conditional_formatting.add(f"{L(C0+ev[0])}8:{L(C0+ev[-1])}{tend}",CellIsRule(operator="equal",formula=["0"],fill=fill(GREEN)))
tl.conditional_formatting.add(f"C8:{lc}{tend}",CellIsRule(operator="equal",formula=["1"],fill=fill(RED)))
tl.conditional_formatting.add(f"C8:{lc}{tend}",CellIsRule(operator="equal",formula=["0"],fill=fill(FREE)))
for i,(clr,txt) in enumerate([(RED,"Booked"),(FREE,"Free"),(GREEN,"Free during event"),(YEL,"Event window")]):
    R=tend+2+i; tl.row_dimensions[R].height=22; tl.cell(R,3).fill=fill(clr)
    c=tl.cell(R,5,txt); c.font=f(11,c=GRAY)
ov.sheet_properties.tabColor=BLUE; tl.sheet_properties.tabColor=GREEN; bk.sheet_properties.tabColor="8E8E93"
wb.save(OUT); print("saved",OUT)
