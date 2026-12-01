export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      cash_movements: {
        Row: {
          amount: number
          cash_register_id: string
          created_at: string
          created_by: string
          id: string
          reason: string | null
          store_id: string
          type: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          cash_register_id: string
          created_at?: string
          created_by: string
          id?: string
          reason?: string | null
          store_id?: string
          type: string
        }
        Update: {
          amount?: number
          cash_register_id?: string
          created_at?: string
          created_by?: string
          id?: string
          reason?: string | null
          store_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_movements_cash_register_id_fkey"
            columns: ["cash_register_id"]
            isOneToOne: false
            referencedRelation: "cash_registers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cash_movements_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      cash_registers: {
        Row: {
          closed_at: string | null
          closed_by: string | null
          closing_amount: number | null
          closing_notes: string | null
          created_at: string
          difference: number | null
          expected_amount: number | null
          id: string
          opened_at: string
          opened_by: string
          opening_amount: number
          opening_notes: string | null
          status: string
          store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          closed_at?: string | null
          closed_by?: string | null
          closing_amount?: number | null
          closing_notes?: string | null
          created_at?: string
          difference?: number | null
          expected_amount?: number | null
          id?: string
          opened_at?: string
          opened_by: string
          opening_amount?: number
          opening_notes?: string | null
          status?: string
          store_id?: string
          updated_at?: string
        }
        Update: {
          closed_at?: string | null
          closed_by?: string | null
          closing_amount?: number | null
          closing_notes?: string | null
          created_at?: string
          difference?: number | null
          expected_amount?: number | null
          id?: string
          opened_at?: string
          opened_by?: string
          opening_amount?: number
          opening_notes?: string | null
          status?: string
          store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cash_registers_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          id: string
          name: string
          sort_order: number
          store_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          store_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "categories_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address_complement: string | null
          address_number: string | null
          address_reference: string | null
          address_street: string | null
          birth_date: string | null
          cpf: string | null
          created_at: string
          credit_balance: number
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string | null
          store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address_complement?: string | null
          address_number?: string | null
          address_reference?: string | null
          address_street?: string | null
          birth_date?: string | null
          cpf?: string | null
          created_at?: string
          credit_balance?: number
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone?: string | null
          store_id?: string
          updated_at?: string
        }
        Update: {
          address_complement?: string | null
          address_number?: string | null
          address_reference?: string | null
          address_street?: string | null
          birth_date?: string | null
          cpf?: string | null
          created_at?: string
          credit_balance?: number
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string | null
          store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_zones: {
        Row: {
          active: boolean
          created_at: string
          fee: number
          id: string
          name: string
          sort_order: number
          store_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          fee?: number
          id?: string
          name: string
          sort_order?: number
          store_id?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          fee?: number
          id?: string
          name?: string
          sort_order?: number
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "delivery_zones_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          category: string | null
          created_at: string
          created_by: string
          description: string
          expense_date: string
          id: string
          notes: string | null
          store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          category?: string | null
          created_at?: string
          created_by: string
          description: string
          expense_date?: string
          id?: string
          notes?: string | null
          store_id?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          category?: string | null
          created_at?: string
          created_by?: string
          description?: string
          expense_date?: string
          id?: string
          notes?: string | null
          store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      ingredient_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          ingredient_id: string
          notes: string | null
          quantity: number
          sale_id: string | null
          sale_item_id: string | null
          store_id: string
          type: Database["public"]["Enums"]["ingredient_movement_type"]
          unit_cost: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          ingredient_id: string
          notes?: string | null
          quantity: number
          sale_id?: string | null
          sale_item_id?: string | null
          store_id?: string
          type: Database["public"]["Enums"]["ingredient_movement_type"]
          unit_cost?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          ingredient_id?: string
          notes?: string | null
          quantity?: number
          sale_id?: string | null
          sale_item_id?: string | null
          store_id?: string
          type?: Database["public"]["Enums"]["ingredient_movement_type"]
          unit_cost?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ingredient_movements_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      ingredients: {
        Row: {
          active: boolean
          cost_per_unit: number
          created_at: string
          id: string
          min_stock: number
          name: string
          stock_quantity: number
          store_id: string
          unit: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          cost_per_unit?: number
          created_at?: string
          id?: string
          min_stock?: number
          name: string
          stock_quantity?: number
          store_id?: string
          unit?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          cost_per_unit?: number
          created_at?: string
          id?: string
          min_stock?: number
          name?: string
          stock_quantity?: number
          store_id?: string
          unit?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ingredients_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      online_order_items: {
        Row: {
          created_at: string
          id: string
          online_order_id: string
          product_id: string | null
          product_name: string
          quantity: number
          store_id: string
          subtotal: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          online_order_id: string
          product_id?: string | null
          product_name: string
          quantity?: number
          store_id?: string
          subtotal: number
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          online_order_id?: string
          product_id?: string | null
          product_name?: string
          quantity?: number
          store_id?: string
          subtotal?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "online_order_items_online_order_id_fkey"
            columns: ["online_order_id"]
            isOneToOne: false
            referencedRelation: "online_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "online_order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "online_order_items_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      online_orders: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          address_complement: string | null
          address_number: string | null
          address_reference: string | null
          address_street: string | null
          asaas_invoice_url: string | null
          asaas_payment_id: string | null
          cancellation_reason: string | null
          cancelled_at: string | null
          cancelled_by: string | null
          created_at: string
          customer_name: string
          customer_phone: string
          delivery_fee: number
          delivery_zone_id: string | null
          delivery_zone_name: string | null
          external_order_id: string | null
          external_payload: Json | null
          external_platform: string | null
          id: string
          notes: string | null
          order_number: number
          order_type: Database["public"]["Enums"]["online_order_type"]
          payment_change_for: number | null
          payment_confirmed_at: string | null
          payment_method: string | null
          sale_id: string | null
          source: string
          status: Database["public"]["Enums"]["online_order_status"]
          store_id: string
          subtotal: number
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          address_complement?: string | null
          address_number?: string | null
          address_reference?: string | null
          address_street?: string | null
          asaas_invoice_url?: string | null
          asaas_payment_id?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          customer_name: string
          customer_phone: string
          delivery_fee?: number
          delivery_zone_id?: string | null
          delivery_zone_name?: string | null
          external_order_id?: string | null
          external_payload?: Json | null
          external_platform?: string | null
          id?: string
          notes?: string | null
          order_number?: number
          order_type: Database["public"]["Enums"]["online_order_type"]
          payment_change_for?: number | null
          payment_confirmed_at?: string | null
          payment_method?: string | null
          sale_id?: string | null
          source?: string
          status?: Database["public"]["Enums"]["online_order_status"]
          store_id?: string
          subtotal?: number
          total?: number
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          address_complement?: string | null
          address_number?: string | null
          address_reference?: string | null
          address_street?: string | null
          asaas_invoice_url?: string | null
          asaas_payment_id?: string | null
          cancellation_reason?: string | null
          cancelled_at?: string | null
          cancelled_by?: string | null
          created_at?: string
          customer_name?: string
          customer_phone?: string
          delivery_fee?: number
          delivery_zone_id?: string | null
          delivery_zone_name?: string | null
          external_order_id?: string | null
          external_payload?: Json | null
          external_platform?: string | null
          id?: string
          notes?: string | null
          order_number?: number
          order_type?: Database["public"]["Enums"]["online_order_type"]
          payment_change_for?: number | null
          payment_confirmed_at?: string | null
          payment_method?: string | null
          sale_id?: string | null
          source?: string
          status?: Database["public"]["Enums"]["online_order_status"]
          store_id?: string
          subtotal?: number
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "online_orders_delivery_zone_id_fkey"
            columns: ["delivery_zone_id"]
            isOneToOne: false
            referencedRelation: "delivery_zones"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "online_orders_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "online_orders_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          created_by: string
          customer_id: string | null
          id: string
          method: Database["public"]["Enums"]["payment_method"]
          notes: string | null
          paid_at: string | null
          sale_id: string | null
          status: Database["public"]["Enums"]["payment_status"]
          store_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          created_by: string
          customer_id?: string | null
          id?: string
          method: Database["public"]["Enums"]["payment_method"]
          notes?: string | null
          paid_at?: string | null
          sale_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          store_id?: string
        }
        Update: {
          amount?: number
          created_at?: string
          created_by?: string
          customer_id?: string | null
          id?: string
          method?: Database["public"]["Enums"]["payment_method"]
          notes?: string | null
          paid_at?: string | null
          sale_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      product_recipes: {
        Row: {
          created_at: string
          id: string
          ingredient_id: string
          product_id: string
          quantity: number
          store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          ingredient_id: string
          product_id: string
          quantity?: number
          store_id?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          ingredient_id?: string
          product_id?: string
          quantity?: number
          store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_recipes_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          active: boolean
          category_id: string | null
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          name: string
          price: number
          store_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          price: number
          store_id?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          store_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "products_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "products_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sale_items: {
        Row: {
          created_at: string
          id: string
          product_id: string | null
          product_name: string
          quantity: number
          sale_id: string
          store_id: string
          subtotal: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id?: string | null
          product_name: string
          quantity?: number
          sale_id: string
          store_id?: string
          subtotal: number
          unit_price: number
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string | null
          product_name?: string
          quantity?: number
          sale_id?: string
          store_id?: string
          subtotal?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "sale_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      sales: {
        Row: {
          created_at: string
          credit_amount: number
          customer_id: string | null
          discount: number
          id: string
          notes: string | null
          operator_id: string
          paid_amount: number
          status: Database["public"]["Enums"]["sale_status"]
          store_id: string
          subtotal: number
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          credit_amount?: number
          customer_id?: string | null
          discount?: number
          id?: string
          notes?: string | null
          operator_id: string
          paid_amount?: number
          status?: Database["public"]["Enums"]["sale_status"]
          store_id?: string
          subtotal?: number
          total?: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          credit_amount?: number
          customer_id?: string | null
          discount?: number
          id?: string
          notes?: string | null
          operator_id?: string
          paid_amount?: number
          status?: Database["public"]["Enums"]["sale_status"]
          store_id?: string
          subtotal?: number
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      store_members: {
        Row: {
          created_at: string
          id: string
          role: string
          store_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role?: string
          store_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: string
          store_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_members_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      store_operators: {
        Row: {
          active: boolean
          created_at: string
          created_by: string
          display_name: string
          email: string
          id: string
          store_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by: string
          display_name: string
          email: string
          id?: string
          store_id?: string
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string
          display_name?: string
          email?: string
          id?: string
          store_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_operators_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      store_settings: {
        Row: {
          banner_enabled: boolean
          banner_url: string | null
          business_hours: NonNullable<Json>
          created_at: string
          delivery_km_tiers: NonNullable<Json>
          delivery_mode: string
          id: string
          logo_url: string | null
          menu_open: boolean
          min_order_value: number
          pix_city: string | null
          pix_key: string | null
          pix_receiver_name: string | null
          rating: number
          show_login_button: boolean
          show_min_order: boolean
          show_rating: boolean
          show_whatsapp_link: boolean
          store_address: string | null
          store_id: string
          store_lat: number | null
          store_lng: number | null
          store_name: string
          updated_at: string
          welcome_message: string | null
          whatsapp_number: string | null
        }
        ComputedFields: never
        Insert: {
          banner_enabled?: boolean
          banner_url?: string | null
          business_hours?: NonNullable<Json>
          created_at?: string
          delivery_km_tiers?: NonNullable<Json>
          delivery_mode?: string
          id?: string
          logo_url?: string | null
          menu_open?: boolean
          min_order_value?: number
          pix_city?: string | null
          pix_key?: string | null
          pix_receiver_name?: string | null
          rating?: number
          show_login_button?: boolean
          show_min_order?: boolean
          show_rating?: boolean
          show_whatsapp_link?: boolean
          store_address?: string | null
          store_id?: string
          store_lat?: number | null
          store_lng?: number | null
          store_name?: string
          updated_at?: string
          welcome_message?: string | null
          whatsapp_number?: string | null
        }
        Update: {
          banner_enabled?: boolean
          banner_url?: string | null
          business_hours?: NonNullable<Json>
          created_at?: string
          delivery_km_tiers?: NonNullable<Json>
          delivery_mode?: string
          id?: string
          logo_url?: string | null
          menu_open?: boolean
          min_order_value?: number
          pix_city?: string | null
          pix_key?: string | null
          pix_receiver_name?: string | null
          rating?: number
          show_login_button?: boolean
          show_min_order?: boolean
          show_rating?: boolean
          show_whatsapp_link?: boolean
          store_address?: string | null
          store_id?: string
          store_lat?: number | null
          store_lng?: number | null
          store_name?: string
          updated_at?: string
          welcome_message?: string | null
          whatsapp_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "store_settings_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      store_shift_assignments: {
        Row: {
          created_at: string
          id: string
          operator_id: string
          shift_id: string
          store_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          operator_id: string
          shift_id: string
          store_id?: string
        }
        Update: {
          created_at?: string
          id?: string
          operator_id?: string
          shift_id?: string
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_shift_assignments_operator_id_store_id_fkey"
            columns: ["operator_id", "store_id"]
            isOneToOne: false
            referencedRelation: "store_operators"
            referencedColumns: ["id", "store_id"]
          },
          {
            foreignKeyName: "store_shift_assignments_shift_id_store_id_fkey"
            columns: ["shift_id", "store_id"]
            isOneToOne: false
            referencedRelation: "store_shifts"
            referencedColumns: ["id", "store_id"]
          },
          {
            foreignKeyName: "store_shift_assignments_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      store_shifts: {
        Row: {
          active: boolean
          created_at: string
          created_by: string
          day_of_week: number
          ends_at: string
          id: string
          name: string
          starts_at: string
          store_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by: string
          day_of_week: number
          ends_at: string
          id?: string
          name: string
          starts_at: string
          store_id?: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string
          day_of_week?: number
          ends_at?: string
          id?: string
          name?: string
          starts_at?: string
          store_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "store_shifts_store_id_fkey"
            columns: ["store_id"]
            isOneToOne: false
            referencedRelation: "stores"
            referencedColumns: ["id"]
          },
        ]
      }
      stores: {
        Row: {
          created_at: string
          current_period_end: string | null
          id: string
          is_default: boolean
          name: string
          owner_id: string
          plan: string
          slug: string
          subscription_status: string
          trial_ends_at: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          is_default?: boolean
          name: string
          owner_id: string
          plan?: string
          slug: string
          subscription_status?: string
          trial_ends_at?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          current_period_end?: string | null
          id?: string
          is_default?: boolean
          name?: string
          owner_id?: string
          plan?: string
          slug?: string
          subscription_status?: string
          trial_ends_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      public_store_settings: {
        Row: {
          banner_enabled: boolean | null
          banner_url: string | null
          business_hours: Json | null
          delivery_km_tiers: Json | null
          delivery_mode: string | null
          id: string | null
          logo_url: string | null
          menu_open: boolean | null
          min_order_value: number | null
          rating: number | null
          show_login_button: boolean | null
          show_min_order: boolean | null
          show_rating: boolean | null
          show_whatsapp_link: boolean | null
          store_address: string | null
          store_lat: number | null
          store_lng: number | null
          store_name: string | null
          welcome_message: string | null
          whatsapp_number: string | null
        }
        ComputedFields: never
        Relationships: []
      }
    }
    Functions: {
      create_online_order: {
        Args: { _items: Json; _order: Json }
        Returns: Json
      }
      create_store: {
        Args: { _name: string; _slug: string; _whatsapp?: string }
        Returns: Json
      }
      current_store_id: { Args: Record<PropertyKey, never>; Returns: string }
      get_online_order: { Args: { _id: string }; Returns: Json }
      get_online_order_status: { Args: { _id: string }; Returns: Json }
      get_public_store_settings: {
        Args: Record<PropertyKey, never>
        Returns: {
          banner_enabled: boolean
          banner_url: string
          business_hours: Json
          delivery_km_tiers: Json
          delivery_mode: string
          id: string
          logo_url: string
          menu_open: boolean
          min_order_value: number
          rating: number
          show_login_button: boolean
          show_min_order: boolean
          show_rating: boolean
          show_whatsapp_link: boolean
          store_address: string
          store_lat: number
          store_lng: number
          store_name: string
          welcome_message: string
          whatsapp_number: string
        }[]
      }
      get_store_by_slug: { Args: { _slug: string }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      is_platform_admin: { Args: Record<PropertyKey, never>; Returns: boolean }
      is_store_admin: { Args: { _store_id: string }; Returns: boolean }
      is_store_member: { Args: { _store_id: string }; Returns: boolean }
      is_store_owner: { Args: { _store_id: string }; Returns: boolean }
      platform_list_stores: { Args: Record<PropertyKey, never>; Returns: Json }
      platform_update_store: {
        Args: {
          _extend_days?: number
          _id: string
          _plan: string
          _status: string
        }
        Returns: undefined
      }
      reset_operational_data: {
        Args: { _reset_stock?: boolean }
        Returns: Json
      }
      upsert_customer_profile: { Args: { _data: Json }; Returns: Json }
    }
    Enums: {
      app_role: "admin" | "operator"
      ingredient_movement_type: "purchase" | "sale" | "adjustment" | "waste"
      online_order_status:
        | "pending"
        | "accepted"
        | "rejected"
        | "completed"
        | "pending_payment"
      online_order_type: "delivery" | "pickup"
      payment_method:
        | "cash"
        | "pix"
        | "debit"
        | "credit"
        | "meal_voucher"
        | "credit_note"
      payment_status: "paid" | "pending"
      sale_status: "open" | "paid" | "partial" | "credit" | "cancelled"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "operator"],
      ingredient_movement_type: ["purchase", "sale", "adjustment", "waste"],
      online_order_status: [
        "pending",
        "accepted",
        "rejected",
        "completed",
        "pending_payment",
      ],
      online_order_type: ["delivery", "pickup"],
      payment_method: [
        "cash",
        "pix",
        "debit",
        "credit",
        "meal_voucher",
        "credit_note",
      ],
      payment_status: ["paid", "pending"],
      sale_status: ["open", "paid", "partial", "credit", "cancelled"],
    },
  },
} as const
