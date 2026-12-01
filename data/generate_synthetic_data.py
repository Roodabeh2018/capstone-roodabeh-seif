import csv, random, datetime as dt
random.seed(42)
menu=[("P01","Margherita","Pizza",8.5),("P02","Salami","Pizza",9.5),("P03","Tonno","Pizza",10.0),("P04","Funghi","Pizza",9.5),("P05","Hawaii","Pizza",10.0),("P06","Diavola","Pizza",10.5),("P07","Vegetariana","Pizza",10.5),("P08","Quattro Formaggi","Pizza",11.0),("A01","Pasta Bolognese","Pasta",9.0),("A02","Pasta Carbonara","Pasta",9.5),("S01","Insalata Mista","Salat",6.5),("D01","Cola 0.33l","Getränk",2.5),("D02","Wasser 0.5l","Getränk",2.0),("X01","Tiramisu","Dessert",4.5)]
with open("menu.csv","w",newline="") as f:
    w=csv.writer(f); w.writerow(["item_id","name","category","price_eur","synthetic"])
    for m in menu: w.writerow([*m,"yes"])
# contact attempts, 4 weeks
start=dt.date(2026,11,2)
wd_mult={0:0.7,1:0.7,2:0.8,3:0.9,4:1.4,5:1.5,6:1.1}
hour_w={11:3,12:6,13:4,14:1.5,15:1,16:1.5,17:4,18:9,19:11,20:9,21:5,22:2}
rows=[];aid=1
for d in range(28):
    day=start+dt.timedelta(days=d); wd=day.weekday()
    n=int(random.gauss(60,6)*wd_mult[wd])
    hours=random.choices(list(hour_w),weights=list(hour_w.values()),k=n)
    for h in sorted(hours):
        peak=hour_w[h]>=9 or (wd in (4,5) and hour_w[h]>=5)
        ch=random.choices(["phone","whatsapp","walk_in"],[0.55,0.30,0.15])[0]
        minute=random.randint(0,59)
        rt="";outcome="order_placed";total="";err="no"
        if ch=="phone":
            miss=0.28 if peak else 0.07
            if random.random()<miss: outcome="missed_call"
        elif ch=="whatsapp":
            r=max(1,int(random.expovariate(1/(22 if peak else 6))))
            rt=r
            if random.random()<0.18: outcome="question_only"
            elif r>30 and random.random()<0.5: outcome="no_reply_lost"
        if outcome=="order_placed":
            k=random.choice([1,1,2,2,2,3,4])
            items=random.choices(menu[:11],k=k)
            total=round(sum(i[3] for i in items)+random.choice([0,0,2.5,5.0]),2)
            if ch!="walk_in" and random.random()<(0.09 if peak else 0.03): err="yes"
        rows.append([f"C{aid:05d}",day.isoformat(),day.strftime("%A"),h,f"{h:02d}:{minute:02d}",ch,outcome,rt,total,err,"yes"]);aid+=1
with open("contact_attempts.csv","w",newline="") as f:
    w=csv.writer(f); w.writerow(["attempt_id","date","weekday","hour","time","channel","outcome","whatsapp_reply_min","order_total_eur","order_error","synthetic"]); w.writerows(rows)
msgs=[("order","Hallo, ich hätte gern 2x Margherita und 1x Cola zum Abholen um 19 Uhr."),("order","Eine Salami groß bitte, Lieferung an die Hauptstraße, Hausnummer 12."),("order","Hi, can I order a Hawaii and a Tiramisu for delivery?"),("order","1x Diavola extra scharf, 1x Funghi, bitte liefern."),("order","Zwei Pasta Bolognese zum Mitnehmen, in 30 Minuten?"),("order","Ich möchte eine Vegetariana ohne Paprika bestellen."),("order","3 Pizzen: Tonno, Salami, Margherita. Lieferung bitte."),("order","Quattro Formaggi und Wasser, abholen um 20:15."),("order","Moin, eine Margherita und Insalata Mista bitte."),("order","Kann ich zwei Salami und eine Cola bestellen? Zahle bar."),
("opening_hours","Habt ihr heute bis 23 Uhr offen?"),("opening_hours","Seid ihr am Montag geöffnet?"),("opening_hours","Ab wann kann man mittags bestellen?"),("opening_hours","Are you open on Sunday evening?"),
("delivery_area","Liefert ihr auch nach Weidenau?"),("delivery_area","Wie hoch ist der Mindestbestellwert für Lieferung?"),("delivery_area","Kostet die Lieferung extra?"),("delivery_area","Do you deliver to the university campus?"),
("menu_question","Habt ihr glutenfreie Pizza?"),("menu_question","Ist die Salami aus Rind oder Schwein?"),("menu_question","Gibt es vegane Optionen?"),("menu_question","Was kostet eine große Margherita?"),("menu_question","Is the Diavola very spicy?"),
("order_status","Wo bleibt meine Bestellung? Habe vor 50 Minuten bestellt."),("order_status","Ist meine Pizza schon unterwegs?"),
("complaint","Die Pizza war kalt, als sie ankam."),("complaint","Ich habe Funghi bestellt und Salami bekommen."),
("change_order","Kann ich bei meiner Bestellung noch eine Cola hinzufügen?"),("change_order","Bitte statt Lieferung doch Abholung.")]
with open("whatsapp_messages.csv","w",newline="") as f:
    w=csv.writer(f); w.writerow(["message_id","type","text","synthetic"])
    for i,(t,x) in enumerate(msgs,1): w.writerow([f"M{i:03d}",t,x,"yes"])
