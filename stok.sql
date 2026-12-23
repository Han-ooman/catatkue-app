-- Run once after the original schema, before deploying the frontend.
begin;
alter table produk add column gambar text check (length(gambar)<=150000),
 add column stok integer check (stok>=0);
alter table modal add column barang_id text references produk(id),
 add column jumlah integer,
 add constraint valid_beli check ((barang_id is null and jumlah is null) or
 (barang_id is not null and jumlah is not null and jumlah>0 and nominal>0));
alter table konsinyasi add column terlacak boolean not null default false;

create function catat_beli() returns trigger language plpgsql set search_path=public as $$
begin
 if tg_op='INSERT' then
   update produk set stok=coalesce(stok,0)+new.jumlah where id=new.barang_id;
   return new;
 end if;
 update produk set stok=stok-old.jumlah where id=old.barang_id;
 return old;
end $$;
create trigger beli after insert or delete on modal for each row execute function catat_beli();

-- Reserve the full shipment. Only settled returns are available again.
create function catat_titip() returns trigger language plpgsql set search_path=public as $$
declare saldo integer; delta integer:=0;
begin
 if tg_op<>'INSERT' then
   if not old.terlacak then
     if tg_op='DELETE' then return old; end if;
     new.terlacak:=false;
     return new;
   end if;
   delta:=old.titip - case when old.status='Lunas' then old.sisa else 0 end;
   if tg_op='DELETE' then
     update produk set stok=stok+delta where id=old.produk_id;
     return old;
   end if;
   if new.produk_id is distinct from old.produk_id then raise exception 'Produk tidak dapat diganti'; end if;
 end if;
 select stok into saldo from produk where id=new.produk_id for update;
 new.terlacak:=saldo is not null;
 if new.terlacak then
   if new.titip<=0 or new.sisa not between 0 and new.titip
      or (tg_op='INSERT' and new.titip>saldo) then raise exception 'Periksa stok dan jumlah titipan'; end if;
   update produk set stok=stok+delta-new.titip+
      case when new.status='Lunas' then new.sisa else 0 end where id=new.produk_id;
 end if;
 return new;
end $$;
create trigger titip before insert or update or delete on konsinyasi for each row execute function catat_titip();
commit;
